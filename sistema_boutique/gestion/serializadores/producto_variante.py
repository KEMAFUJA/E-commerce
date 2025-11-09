from rest_framework import serializers
from gestion.models import ProductoVariante

class ProductoVarianteSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductoVariante
        fields = '__all__'
