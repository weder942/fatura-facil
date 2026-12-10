from datetime import date
from decimal import Decimal

import pytest
from django.urls import reverse

from fatura_facil.models import Lancamento
from fatura_facil.models.choices import Origem
from fatura_facil.tests.factories import FonteFactory, criar_compra

pytestmark = pytest.mark.django_db
LISTA = reverse("fatura_facil:estorno-list")


def _detalhe(estorno):
    return reverse("fatura_facil:estorno-detail", args=[estorno.id])


def _estorno(**kwargs):
    dados = {
        "competencia": date(2026, 12, 1),
        "valor": Decimal("-20.24"),
        "texto": "APPLE.COM/BILL",
        "tipo": Lancamento.Tipo.ESTORNO,
        **kwargs,
    }
    if "fonte" not in dados:
        dados["fonte"] = FonteFactory(cartao=True)
    return Lancamento.objects.create(**dados)


def test_exige_login(api_client):
    assert api_client.post(LISTA, {}).status_code == 401


@pytest.mark.parametrize("digitado", ["20.24", "-20.24"])
def test_cria_sempre_negativo(api_client_logado, digitado):
    fonte = FonteFactory(cartao=True)

    resposta = api_client_logado.post(
        LISTA,
        {"fonte": fonte.id, "competencia": "2026-12", "descricao": " Estorno loja ", "valor": digitado},
        format="json",
    )

    assert resposta.status_code == 201
    assert resposta.json() == {
        "id": resposta.json()["id"],
        "fonte": fonte.id,
        "competencia": "2026-12",
        "descricao": "Estorno loja",
        "valor": "-20.24",
        "status": "previsto",
        "origem": "manual",
    }
    estorno = Lancamento.objects.get()
    assert (estorno.tipo, estorno.compra, estorno.valor) == (Lancamento.Tipo.ESTORNO, None, Decimal("-20.24"))


def test_recusa_valor_zero_descricao_vazia_e_fonte_inativa(api_client_logado):
    fonte = FonteFactory(ativa=False)

    resposta = api_client_logado.post(
        LISTA,
        {"fonte": fonte.id, "competencia": "2026-12", "descricao": "  ", "valor": "0"},
        format="json",
    )

    assert resposta.status_code == 400
    assert set(resposta.json()) == {"fonte", "descricao", "valor"}


def test_abre_e_edita_o_estorno_importado(api_client_logado):
    estorno = _estorno(origem=Origem.IMPORTACAO, status=Lancamento.Status.CONFIRMADO)

    assert api_client_logado.get(_detalhe(estorno)).json()["descricao"] == "APPLE.COM/BILL"

    resposta = api_client_logado.patch(
        _detalhe(estorno), {"descricao": "Estorno Apple", "valor": "25.00"}, format="json"
    )

    assert resposta.status_code == 200
    estorno.refresh_from_db()
    assert (estorno.texto, estorno.valor, estorno.status) == (
        "Estorno Apple",
        Decimal("-25.00"),
        Lancamento.Status.CONFIRMADO,
    )


def test_edita_mantendo_fonte_que_ficou_inativa(api_client_logado):
    estorno = _estorno(fonte=FonteFactory(ativa=False))

    resposta = api_client_logado.patch(_detalhe(estorno), {"fonte": estorno.fonte_id, "valor": "1"}, format="json")

    assert resposta.status_code == 200


def test_exclui(api_client_logado):
    estorno = _estorno()

    assert api_client_logado.delete(_detalhe(estorno)).status_code == 204
    assert not Lancamento.objects.exists()


def test_parcela_de_compra_nao_e_estorno(api_client_logado):
    parcela = criar_compra().lancamentos.get()

    assert api_client_logado.get(_detalhe(parcela)).status_code == 404
    assert api_client_logado.delete(_detalhe(parcela)).status_code == 404
