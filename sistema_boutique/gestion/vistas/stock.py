from rest_framework import viewsets
from gestion.models import Stock
from gestion.serializadores.stock import StockSerializer

class StockViewSet(viewsets.ModelViewSet):
    queryset = Stock.objects.all()
    serializer_class = StockSerializer
