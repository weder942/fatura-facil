"""Leitor da fatura fechada ("Fatura mensal") do Bradesco Cartões e da Amazon.

Enquanto a fatura está aberta, o app gera um extrato (ver `bradesco.py`). Depois
do fechamento, o PDF passa a ser a fatura mensal, com outro desenho:

- Bradesco: colunas Data, Histórico de Lançamentos, Cidade, US$, Cotação e R$,
  ao lado de um painel (limites, taxas) que ocupa as mesmas alturas;
- Amazon (Bradescard): colunas Data, Descrição (com a cidade junto) e Valor R$.

Nas duas, o crédito traz o sinal no fim ("54,90-"), a parcela vem colada na
descrição ("GABRIEL09/10", "SANTANA D(11/12)") e o que não cabe na linha quebra
para baixo ("04/0" e, embaixo, "5"). A fatura traz o vencimento, que define a
competência, e o fechamento ("Disponível em"), que dá o ano das datas.

Como no extrato, a leitura usa a posição das palavras: cada lançamento começa
por uma data "dd/mm" na coluna Data, o valor é o que está alinhado com a coluna
R$ na mesma linha, e a descrição são as palavras da coluna de descrição naquela
linha e nas quebras logo abaixo dela.
"""

import re
from collections.abc import Iterable
from dataclasses import dataclass
from datetime import date
from decimal import Decimal

from fatura_facil.services.fatura.leitura import (
    FaturaLida,
    FormatoDeFaturaDesconhecidoError,
    LinhaDaFatura,
    PaginaDoPdf,
)

__all__ = ["e_fatura_fechada_amazon", "e_fatura_fechada_bradesco", "ler_fatura_fechada"]

_DIA_MES = re.compile(r"^(\d{2})/(\d{2})$")
_DATA = re.compile(r"^(\d{2})/(\d{2})/(\d{4})$")
_DINHEIRO = re.compile(r"^\d{1,3}(?:\.\d{3})*,\d{2}-?$")
_CARTAO = re.compile(r"(?:X{4}|\*{4})[ .](\d{4})(?!\d)")
_PARCELA = re.compile(r"\(?(\d{1,2})/(\d{1,2})\)?$")
_PARCELA_QUEBRADA = re.compile(r"(\d/\d?) (\d{1,2})$")  # "04/0 5" -> "04/05"
_VENCIMENTO = re.compile(
    r"Total da fatura\s+Vencimento[^\n]*\n[^\n]*?R\$\s?(\d{1,3}(?:\.\d{3})*,\d{2})\s+(\d{2})/(\d{2})/(\d{4})"
)

# Tolerância de alinhamento (pontos do PDF).
_ALINHAMENTO = 3.0
# A descrição quebra só para baixo, a uns 8 pontos da linha da data.
_QUEBRA_MAXIMA = 11.0
# Os valores ficam alinhados à direita, um pouco depois do título "R$" (o "-" do crédito vai além).
_FOLGA_DO_VALOR = 15.0


@dataclass(frozen=True)
class _Layout:
    banco: str
    assinatura: re.Pattern  # o cabeçalho da tabela no texto corrido
    descricao: str  # título da coluna da descrição
    fim_da_descricao: str  # título da coluna que vem depois dela


_BRADESCO = _Layout(
    banco="Bradesco Cartões",
    assinatura=re.compile(r"^Data Histórico de Lançamentos Cidade\b", re.MULTILINE),
    descricao="Histórico",
    fim_da_descricao="Cidade",
)
_AMAZON = _Layout(
    banco="Amazon (Bradescard)",
    assinatura=re.compile(r"^Data Descrição Valor R\$", re.MULTILINE),
    descricao="Descrição",
    fim_da_descricao="Valor",
)


@dataclass
class _Colunas:
    descricao: float  # x0 da coluna da descrição (antes dela, só a data)
    fim: float  # x0 da coluna seguinte
    valor: tuple[float, float]  # x0 e x1 do título "R$" da coluna de valores


def e_fatura_fechada_bradesco(paginas: list[PaginaDoPdf]) -> bool:
    return _e_do_layout(paginas, _BRADESCO)


def e_fatura_fechada_amazon(paginas: list[PaginaDoPdf]) -> bool:
    return _e_do_layout(paginas, _AMAZON)


def _e_do_layout(paginas: list[PaginaDoPdf], layout: _Layout) -> bool:
    texto = _texto(paginas)
    return "fatura mensal" in texto.lower() and bool(layout.assinatura.search(texto))


def ler_fatura_fechada(paginas: list[PaginaDoPdf]) -> FaturaLida:
    layout = _BRADESCO if e_fatura_fechada_bradesco(paginas) else _AMAZON
    vencimento = _VENCIMENTO.search(_texto(paginas))
    if vencimento is None:
        raise FormatoDeFaturaDesconhecidoError("A fatura fechada não traz o total e o vencimento.")

    dia, mes, ano = (int(parte) for parte in vencimento.group(2, 3, 4))
    vence_em = date(ano, mes, dia)
    fatura = FaturaLida(
        banco=layout.banco,
        emitida_em=_fechamento(paginas) or vence_em,
        total=_valor(vencimento.group(1)),
        vencimento=vence_em,
    )

    colunas: _Colunas | None = None
    cartao = ""
    for pagina in paginas:
        colunas, cartao = _ler_pagina(pagina.palavras, layout, colunas, cartao, fatura)
    return fatura


def _texto(paginas: list[PaginaDoPdf]) -> str:
    return "\n".join(pagina.texto for pagina in paginas)


def _fechamento(paginas: list[PaginaDoPdf]) -> date | None:
    """A data logo abaixo de "Disponível em", no quadro de limites."""
    for pagina in paginas:
        for rotulo in (p for p in pagina.palavras if p["text"] == "Disponível"):
            for palavra in pagina.palavras:
                encontrada = _DATA.match(palavra["text"])
                if (
                    encontrada
                    and 0 < palavra["top"] - rotulo["top"] <= 15
                    and rotulo["x0"] - 15 <= palavra["x0"] <= rotulo["x1"] + 30
                ):
                    dia, mes, ano = (int(parte) for parte in encontrada.groups())
                    return date(ano, mes, dia)
    return None


def _ler_pagina(palavras: list[dict], layout: _Layout, colunas: _Colunas | None, cartao: str, fatura: FaturaLida):
    """Lê os lançamentos de uma página; devolve as colunas e o cartão em vigor no fim dela."""
    marcos = sorted(_marcos(palavras, layout), key=lambda marco: marco[0])
    datas = sorted((p for p in palavras if _DIA_MES.match(p["text"])), key=lambda p: p["top"])

    for data in datas:
        for topo, tipo, valor in marcos:
            if topo > data["top"] + _ALINHAMENTO:
                break
            if tipo == "colunas":
                colunas = valor
            else:
                cartao = valor
        if colunas is None or data["x0"] >= colunas.descricao:
            continue
        proxima = next(
            (d["top"] for d in datas if d["top"] > data["top"] + _ALINHAMENTO and d["x0"] < colunas.descricao), None
        )
        linha = _lancamento(data, proxima, palavras, colunas, cartao, fatura.emitida_em)
        if linha is not None:
            fatura.linhas.append(linha)

    for _, tipo, valor in marcos:
        if tipo == "colunas":
            colunas = valor
        else:
            cartao = valor
    return colunas, cartao


def _marcos(palavras: list[dict], layout: _Layout) -> Iterable[tuple[float, str, object]]:
    """Cabeçalhos da tabela e números de cartão, com a altura em que aparecem."""
    for topo, linha in _linhas(palavras).items():
        if cartao := _CARTAO.search(" ".join(p["text"] for p in linha)):
            yield topo, "cartao", cartao.group(1)
        titulo = next((p for p in linha if p["text"] == layout.descricao), None)
        if titulo is None:
            continue
        depois = [p for p in linha if p["x0"] > titulo["x0"]]
        fim = next((p for p in depois if p["text"] == layout.fim_da_descricao), None)
        valor = next((p for p in reversed(depois) if p["text"] == "R$"), None)
        if any(p["text"] == "Data" and p["x0"] < titulo["x0"] for p in linha) and fim and valor:
            yield topo, "colunas", _Colunas(titulo["x0"] - 2, fim["x0"] - 2, (valor["x0"], valor["x1"]))


def _linhas(palavras: list[dict]) -> dict[float, list[dict]]:
    """Agrupa as palavras por altura, da esquerda para a direita."""
    linhas: dict[float, list[dict]] = {}
    for palavra in sorted(palavras, key=lambda p: (p["top"], p["x0"])):
        topo = next((t for t in linhas if abs(t - palavra["top"]) < _ALINHAMENTO), palavra["top"])
        linhas.setdefault(topo, []).append(palavra)
    return {topo: sorted(linha, key=lambda p: p["x0"]) for topo, linha in linhas.items()}


def _lancamento(
    data: dict, proxima: float | None, palavras: list[dict], colunas: _Colunas, cartao: str, emitida_em: date
) -> LinhaDaFatura | None:
    mesma_linha = [p for p in palavras if abs(p["top"] - data["top"]) < _ALINHAMENTO]
    valor = next((p for p in mesma_linha if _e_valor(p, colunas)), None)
    if valor is None:
        return None

    # Linhas que começam na coluna Data sem ser lançamento ("Total para...", nome do titular) não são quebra.
    alheias = [p["top"] for p in palavras if p["x0"] < colunas.descricao and not _DIA_MES.match(p["text"])]
    limite = min(data["top"] + _QUEBRA_MAXIMA, (proxima or 1e9) - _ALINHAMENTO)
    descricao = [
        p
        for p in palavras
        if p["x0"] >= colunas.descricao
        and p["x1"] <= colunas.fim
        and data["top"] - _ALINHAMENTO < p["top"] < limite
        and (abs(p["top"] - data["top"]) < _ALINHAMENTO or not any(abs(t - p["top"]) < _ALINHAMENTO for t in alheias))
    ]
    descricao.sort(key=lambda p: (round(p["top"]), p["x0"]))
    texto = _PARCELA_QUEBRADA.sub(r"\1\2", " ".join(p["text"] for p in descricao))

    descricao_sem_parcela, parcela, n_parcelas = texto, None, None
    encontrada = _PARCELA.search(texto)
    if encontrada and 1 <= int(encontrada.group(1)) <= int(encontrada.group(2)):
        parcela, n_parcelas = int(encontrada.group(1)), int(encontrada.group(2))
        descricao_sem_parcela = texto[: encontrada.start()].strip()

    return LinhaDaFatura(
        data=_data_completa(data["text"], emitida_em),
        descricao=descricao_sem_parcela,
        valor=_valor(valor["text"]),
        texto=f"{data['text']} {texto} {valor['text']}",
        parcela=parcela,
        n_parcelas=n_parcelas,
        cartao=cartao,
    )


def _e_valor(palavra: dict, colunas: _Colunas) -> bool:
    inicio, fim = colunas.valor
    return bool(_DINHEIRO.match(palavra["text"])) and inicio <= palavra["x1"] <= fim + _FOLGA_DO_VALOR


def _data_completa(dia_mes: str, referencia: date) -> date:
    """A fatura não traz o ano: é o do fechamento, ou o anterior se a data cair depois dele."""
    dia, mes = (int(parte) for parte in dia_mes.split("/"))
    candidata = date(referencia.year, mes, dia)
    return candidata if candidata <= referencia else date(referencia.year - 1, mes, dia)


def _valor(texto: str) -> Decimal:
    sinal = -1 if texto.endswith("-") else 1
    return sinal * Decimal(texto.rstrip("-").replace(".", "").replace(",", "."))
