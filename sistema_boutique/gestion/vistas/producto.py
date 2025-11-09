from rest_framework import viewsets
from gestion.models import Producto
from gestion.serializadores.producto import ProductoSerializer

class ProductoViewSet(viewsets.ModelViewSet):
    queryset = Producto.objects.all()
    serializer_class = ProductoSerializer
