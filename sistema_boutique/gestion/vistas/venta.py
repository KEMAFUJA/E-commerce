from rest_framework import viewsets
from gestion.models import Venta
from gestion.serializadores.venta import VentaSerializer

class VentaViewSet(viewsets.ModelViewSet):
    queryset = Venta.objects.all()
    serializer_class = VentaSerializer
