from django.urls import path, include
from rest_framework.routers import DefaultRouter

from gestion.vistas.categoria import CategoriaViewSet
from gestion.vistas.producto import ProductoViewSet
from gestion.vistas.producto_variante import ProductoVarianteViewSet
from gestion.vistas.producto_imagen import ProductoImagenViewSet
from gestion.vistas.sucursal import SucursalViewSet
from gestion.vistas.stock import StockViewSet
from gestion.vistas.movimiento_stock import MovimientoStockViewSet
from gestion.vistas.cliente import ClienteViewSet
from gestion.vistas.venta import VentaViewSet
from gestion.vistas.venta_detalle import VentaDetalleViewSet
from gestion.vistas.pago import PagoViewSet
from gestion.vistas.rol import RolViewSet
from gestion.vistas.usuario import UsuarioViewSet

router = DefaultRouter()
router.register(r'categorias', CategoriaViewSet)
router.register(r'productos', ProductoViewSet)
router.register(r'producto_variantes', ProductoVarianteViewSet)
router.register(r'producto_imagenes', ProductoImagenViewSet)
router.register(r'sucursales', SucursalViewSet)
router.register(r'stocks', StockViewSet)
router.register(r'movimientos_stock', MovimientoStockViewSet)
router.register(r'clientes', ClienteViewSet)
router.register(r'ventas', VentaViewSet)
router.register(r'venta_detalles', VentaDetalleViewSet)
router.register(r'pagos', PagoViewSet)
router.register(r'roles', RolViewSet)
router.register(r'usuarios', UsuarioViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
