from decimal import Decimal

from rest_framework import serializers

from fatura_facil.models import Lancamento
from fatura_facil.serializers.competencia_field import CompetenciaField

__all__ = ["EstornoSerializer"]


class EstornoSerializer(serializers.ModelSerializer):
    """Crédito na fatura (estorno, devolução): um lançamento sem compra, sempre negativo.

    Aceita o valor com ou sem sinal ("20.24" ou "-20.24") e grava negativo.
    """

    competencia = CompetenciaField()
    descricao = serializers.CharField(source="texto", max_length=200)
    valor = serializers.DecimalField(max_digits=12, decimal_places=2)

    class Meta:
        model = Lancamento
        fields = ["id", "fonte", "competencia", "descricao", "valor", "status", "origem"]
        read_only_fields = ["status", "origem"]

    def validate_descricao(self, descricao: str) -> str:
        if not descricao.strip():
            raise serializers.ValidationError("Informe a descrição.")
        return descricao.strip()

    def validate_valor(self, valor: Decimal) -> Decimal:
        if valor == 0:
            raise serializers.ValidationError("O valor do estorno não pode ser zero.")
        return -abs(valor)

    def validate_fonte(self, fonte):
        mudou = self.instance is None or self.instance.fonte_id != fonte.id
        if mudou and not fonte.ativa:
            raise serializers.ValidationError(f"A fonte {fonte.nome} está inativa.")
        return fonte

    def create(self, validated_data):
        return super().create({**validated_data, "tipo": Lancamento.Tipo.ESTORNO})
