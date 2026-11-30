from datetime import date
from decimal import Decimal as D

import pytest

from fatura_facil.services.fatura.leitor import ler_fatura
from fatura_facil.services.fatura.leitura import FormatoDeFaturaDesconhecidoError, LinhaDaFatura
from fatura_facil.tests.factories import (
    CabecalhoFechada,
    LinhaFechada,
    TextoFechada,
    TitularFechada,
    criar_fatura_fechada,
)


def _ler(*paginas, **kwargs):
    return ler_fatura(criar_fatura_fechada(*paginas, **kwargs))


def _resumo(linha: LinhaDaFatura):
    return linha.data, linha.descricao, linha.parcela, linha.n_parcelas, linha.valor


class TestBradesco:
    def test_le_fechamento_vencimento_total_e_lancamentos(self):
        fatura = _ler(
            [
                CabecalhoFechada(),
                LinhaFechada("10/11", "PAGTO. POR DEB EM C/C", "5.750,46-"),
                TitularFechada("9241"),
                LinhaFechada("21/11", "RESTAURANTE AGRIDOCE", "33,69", cidade="VALENCA"),
            ],
            total="33,69",
        )

        assert fatura.banco == "Bradesco Cartões"
        assert fatura.emitida_em == date(2026, 11, 27)
        assert fatura.vencimento == date(2026, 12, 10)
        assert fatura.total == D("33.69")
        assert [_resumo(linha) for linha in fatura.linhas] == [
            (date(2026, 11, 10), "PAGTO. POR DEB EM C/C", None, None, D("-5750.46")),
            (date(2026, 11, 21), "RESTAURANTE AGRIDOCE", None, None, D("33.69")),
        ]
        assert fatura.linhas[1].cartao == "9241"
        assert fatura.linhas[1].texto == "21/11 RESTAURANTE AGRIDOCE 33,69"

    def test_cidade_quebrada_e_painel_ao_lado_nao_entram(self):
        fatura = _ler(
            [
                CabecalhoFechada(),
                LinhaFechada("30/10", "MendocaSuper", "54,79", cidade="BARRA DO", ao_lado="Compras R$ 24.000,00"),
                TextoFechada("GARC", x=205.5, dy=-8),
            ]
        )

        assert [_resumo(linha) for linha in fatura.linhas] == [
            (date(2026, 10, 30), "MendocaSuper", None, None, D("54.79"))
        ]

    def test_parcela_colada_separada_e_quebrada(self):
        fatura = _ler(
            [
                CabecalhoFechada(),
                LinhaFechada("05/03", "MERCADOLIVRE*GABRIEL09/10", "199,99"),
                LinhaFechada("08/09", "QUEIROZ MOTOS 03/03", "123,33"),
                LinhaFechada("27/10", "MERCADOLIVRE*MERCADO04/0", "94,81", abaixo="5"),
                LinhaFechada("23/04", "WWW-CASASBAHIA-COM-", "180,67", abaixo="B08/12"),
            ]
        )

        assert [_resumo(linha) for linha in fatura.linhas] == [
            (date(2026, 3, 5), "MERCADOLIVRE*GABRIEL", 9, 10, D("199.99")),
            (date(2026, 9, 8), "QUEIROZ MOTOS", 3, 3, D("123.33")),
            (date(2026, 10, 27), "MERCADOLIVRE*MERCADO", 4, 5, D("94.81")),
            (date(2026, 4, 23), "WWW-CASASBAHIA-COM- B", 8, 12, D("180.67")),
        ]

    def test_numero_que_nao_e_parcela_fica_na_descricao(self):
        fatura = _ler([CabecalhoFechada(), LinhaFechada("02/11", "TARIFA 13/12", "9,90")])

        assert _resumo(fatura.linhas[0]) == (date(2026, 11, 2), "TARIFA 13/12", None, None, D("9.90"))

    def test_titular_logo_abaixo_nao_entra_na_descricao_e_troca_o_cartao(self):
        fatura = _ler(
            [
                CabecalhoFechada(),
                TitularFechada("9241"),
                LinhaFechada("27/11", "CUSTO TRANS. EXTERIOR-IOF", "6,02"),
                TextoFechada("FULANO DE TAL Cartão 4066 XXXX XXXX 0047", dy=-5),
                LinhaFechada("15/11", "MERCADOLIVRE*RAFAEL", "21,99"),
            ]
        )

        assert [(linha.descricao, linha.cartao) for linha in fatura.linhas] == [
            ("CUSTO TRANS. EXTERIOR-IOF", "9241"),
            ("MERCADOLIVRE*RAFAEL", "0047"),
        ]

    def test_pagina_sem_cabecalho_usa_as_colunas_e_o_cartao_da_anterior(self):
        fatura = _ler(
            [CabecalhoFechada(), TitularFechada("9241"), LinhaFechada("12/11", "UBER", "14,39")],
            [LinhaFechada("13/11", "LANCHONETE CEBOLINHA", "34,00"), TextoFechada("Total para FULANO 48,39")],
        )

        assert [(linha.descricao, linha.cartao) for linha in fatura.linhas] == [
            ("UBER", "9241"),
            ("LANCHONETE CEBOLINHA", "9241"),
        ]

    def test_data_antes_do_cabecalho_ou_sem_valor_nao_e_lancamento(self):
        fatura = _ler(
            [
                LinhaFechada("01/11", "ANTES DO CABECALHO", "1,00"),
                CabecalhoFechada(),
                TextoFechada("02/11 SEM VALOR"),
                LinhaFechada("03/11", "CERTO", "3,00"),
            ]
        )

        assert [linha.descricao for linha in fatura.linhas] == ["CERTO"]

    def test_data_depois_do_fechamento_e_do_ano_anterior(self):
        fatura = _ler([CabecalhoFechada(), LinhaFechada("15/12", "COMPRA", "1,00")])

        assert fatura.linhas[0].data == date(2025, 12, 15)

    def test_sem_fechamento_o_ano_vem_do_vencimento(self):
        fatura = _ler([CabecalhoFechada(), LinhaFechada("05/12", "COMPRA", "1,00")], fechamento=None)

        assert fatura.emitida_em == date(2026, 12, 10)
        assert fatura.linhas[0].data == date(2026, 12, 5)

    def test_sem_vencimento(self):
        with pytest.raises(FormatoDeFaturaDesconhecidoError, match="vencimento"):
            _ler([CabecalhoFechada()], vencimento="")


class TestAmazon:
    def test_le_parcela_entre_parenteses_credito_e_cartao(self):
        fatura = _ler(
            [
                CabecalhoFechada(),
                TitularFechada("6011"),
                LinhaFechada("07/01", "LIVELO*Clube Livelo SANTANA D(11/12)", "42,65"),
                LinhaFechada("27/10", "FLY*G3*LTXCRO BARUERI (01/04)", "172,28"),
                LinhaFechada("24/10", "APPLE.COM/BILL SAO PAULO BRA", "20,24-"),
                LinhaFechada("10/11", "PAGAMENTO RECEBIDO - OBRIGADO", "1.365,34-", ao_lado="Compras R$ 11.210,00"),
            ],
            amazon=True,
            total="194,69",
            fechamento="25/11/2026",
        )

        assert fatura.banco == "Amazon (Bradescard)"
        assert (fatura.emitida_em, fatura.vencimento, fatura.total) == (
            date(2026, 11, 25),
            date(2026, 12, 10),
            D("194.69"),
        )
        assert [_resumo(linha) for linha in fatura.linhas] == [
            (date(2026, 1, 7), "LIVELO*Clube Livelo SANTANA D", 11, 12, D("42.65")),
            (date(2026, 10, 27), "FLY*G3*LTXCRO BARUERI", 1, 4, D("172.28")),
            (date(2026, 10, 24), "APPLE.COM/BILL SAO PAULO BRA", None, None, D("-20.24")),
            (date(2026, 11, 10), "PAGAMENTO RECEBIDO - OBRIGADO", None, None, D("-1365.34")),
        ]
        assert {linha.cartao for linha in fatura.linhas} == {"6011"}

    def test_nome_do_titular_acima_nao_entra_na_descricao(self):
        fatura = _ler(
            [CabecalhoFechada(), TextoFechada("FULANO DE TAL", x=48.5), LinhaFechada("28/10", "IOF", "3,88")],
            amazon=True,
        )

        assert [linha.descricao for linha in fatura.linhas] == ["IOF"]


def test_fatura_mensal_sem_a_tabela_de_lancamentos_nao_e_reconhecida():
    pdf = criar_fatura_fechada([TextoFechada("Data Histórico")])

    with pytest.raises(FormatoDeFaturaDesconhecidoError, match="fatura mensal do Bradesco e da Amazon"):
        ler_fatura(pdf)
