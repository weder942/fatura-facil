"""PDFs sintéticos no layout da fatura fechada ("Fatura mensal") do Bradesco e da Amazon.

As faturas reais têm nome, endereço, CPF e número de cartão, então os testes
montam as suas, com as colunas nas posições das reais:

- Bradesco: Data, Histórico de Lançamentos, Cidade, US$, Cotação e R$ (valores
  alinhados à direita em x=344,4), com um painel de limites e taxas à direita;
- Amazon: Data, Descrição e Valor R$ (valores alinhados à direita em x=288,1).
"""

from dataclasses import dataclass

from fatura_facil.tests.factories.fatura_pdf_factory import criar_pdf, x_alinhado_a_direita

__all__ = ["CabecalhoFechada", "LinhaFechada", "TextoFechada", "TitularFechada", "criar_fatura_fechada"]

_ESPACO = 15  # entre um lançamento e o próximo
_QUEBRA = 7  # distância da linha quebrada de uma descrição
_TAMANHO = 7  # a fatura mensal usa letra menor que o extrato


@dataclass(frozen=True)
class _Desenho:
    data: float
    descricao: float
    cidade: float | None
    cabecalho: tuple[tuple[float, str], ...]  # (x0, texto) na linha dos títulos
    valor: float  # x1 dos valores
    titular: str  # como aparece o cartão: {final} é trocado pelo final


_BRADESCO = _Desenho(
    data=45.4,
    descricao=66.6,
    cidade=205.5,
    cabecalho=((45.3, "Data"), (66.6, "Histórico de Lançamentos"), (204.3, "Cidade"), (253.2, "US$"), (332.3, "R$")),
    valor=344.4,
    titular="FULANO DE TAL Cartão 4066 XXXX XXXX {final}",
)
_AMAZON = _Desenho(
    data=48.5,
    descricao=73.3,
    cidade=None,
    cabecalho=((48.5, "Data"), (71.2, "Descrição"), (259.0, "Valor R$")),
    valor=288.1,
    titular="FULANO DE TAL 5373.63**.****.{final}",
)


@dataclass
class CabecalhoFechada:
    """A linha de títulos das colunas."""


@dataclass
class TitularFechada:
    final: str


@dataclass
class LinhaFechada:
    data: str  # "dd/mm"
    descricao: str
    valor: str  # "1.234,56" ou, no crédito, "54,90-"
    abaixo: str = ""  # parte da descrição que quebra para a linha de baixo
    cidade: str = ""  # só no Bradesco
    ao_lado: str = ""  # texto do painel da direita na mesma altura (limites, taxas)


@dataclass
class TextoFechada:
    texto: str
    x: float = 45.4
    dy: float = 0  # deslocamento vertical; negativo aproxima da linha de cima


def criar_fatura_fechada(
    *paginas: list,
    amazon: bool = False,
    total: str = "0,00",
    vencimento: str = "10/12/2026",
    fechamento: str | None = "27/11/2026",
) -> bytes:
    """A 1ª página é o resumo (total, vencimento); cada página seguinte é uma lista
    de CabecalhoFechada, TitularFechada, LinhaFechada e TextoFechada, de cima para baixo."""
    desenho = _AMAZON if amazon else _BRADESCO
    resumo = [
        (42.6, 19, "Fatura mensal" if amazon else "Fatura Mensal"),
        (49.7, 95, "Total da fatura"),
        (175.7, 95, "Vencimento"),
        (49.7, 123, f"RUA DE TAL R$ {total}"),
        (172.7, 123, vencimento),
    ]
    desenhos = [resumo]
    for numero, itens in enumerate(paginas):
        textos = []
        if numero == 0 and fechamento:
            textos += [(503.8, 121, "Disponível em"), (509.0, 129, fechamento)]
        topo = 109.0
        for item in itens:
            textos += _desenhar(item, topo, desenho)
            topo += _ESPACO
        desenhos.append(textos)
    return criar_pdf(desenhos, tamanho=_TAMANHO)


def _desenhar(item, topo: float, desenho: _Desenho) -> list[tuple[float, float, str]]:
    if isinstance(item, CabecalhoFechada):
        return [(x, topo, texto) for x, texto in desenho.cabecalho]
    if isinstance(item, TitularFechada):
        return [(desenho.data, topo, desenho.titular.format(final=item.final))]
    if isinstance(item, TextoFechada):
        return [(item.x, topo + item.dy, item.texto)]
    textos = [
        (desenho.data, topo, item.data),
        (x_alinhado_a_direita(desenho.valor + _largura_do_sinal(item.valor), item.valor, _TAMANHO), topo, item.valor),
    ]
    if item.descricao:
        textos.append((desenho.descricao, topo, item.descricao))
    if item.abaixo:
        textos.append((desenho.descricao, topo + _QUEBRA, item.abaixo))
    if item.cidade and desenho.cidade is not None:
        textos.append((desenho.cidade, topo, item.cidade))
    if item.ao_lado:
        textos.append((364.3, topo, item.ao_lado))
    return textos


def _largura_do_sinal(valor: str) -> float:
    """O "-" do crédito fica depois da coluna, como na fatura real."""
    return 5.3 if valor.endswith("-") else 0
