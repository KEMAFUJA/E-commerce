import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexto/ThemeContext";

import Dashboard from "./paginas/Dashboard";
import Categorias from "./paginas/categoria";
import Productos from "./paginas/producto";
import ProductoVariantes from "./paginas/producto_variante";
import ProductoImagenes from "./paginas/producto_imagen";
import Sucursales from "./paginas/sucursal";
import Stocks from "./paginas/stock";
import MovimientosStock from "./paginas/movimiento_stock";
import Clientes from "./paginas/cliente";
import Ventas from "./paginas/venta";
import VentaDetalles from "./paginas/venta_detalle";
import Pagos from "./paginas/pago";
import Usuarios from "./paginas/usuario";
import Roles from "./paginas/rol";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Dashboard />} />
          {/* Gestión de Datos */}
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/producto_variantes" element={<ProductoVariantes />} />
          <Route path="/producto_imagenes" element={<ProductoImagenes />} />
          <Route path="/sucursales" element={<Sucursales />} />
          <Route path="/stocks" element={<Stocks />} />
          <Route path="/movimientos_stock" element={<MovimientosStock />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/ventas" element={<Ventas />} />
          <Route path="/venta_detalles" element={<VentaDetalles />} />
          <Route path="/pagos" element={<Pagos />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/roles" element={<Roles />} />

        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
