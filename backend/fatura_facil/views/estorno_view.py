from rest_framework import viewsets

from fatura_facil.models import Lancamento
from fatura_facil.serializers import EstornoSerializer

__all__ = ["EstornoViewSet"]


class EstornoViewSet(viewsets.ModelViewSet):
    """Estornos lançados à mão ou vindos da fatura (lançamentos de crédito sem compra)."""

    queryset = Lancamento.objects.filter(tipo=Lancamento.Tipo.ESTORNO, compra__isnull=True)
    serializer_class = EstornoSerializer
    http_method_names = ["get", "post", "put", "patch", "delete", "head", "options"]
