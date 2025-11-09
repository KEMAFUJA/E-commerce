from rest_framework import serializers
from gestion.models import VentaDetalle

class VentaDetalleSerializer(serializers.ModelSerializer):
    class Meta:
        model = VentaDetalle
        fields = '__all__'
