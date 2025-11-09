from rest_framework import viewsets
from gestion.models import VentaDetalle
from gestion.serializadores.venta_detalle import VentaDetalleSerializer

class VentaDetalleViewSet(viewsets.ModelViewSet):
    queryset = VentaDetalle.objects.all()
    serializer_class = VentaDetalleSerializer
