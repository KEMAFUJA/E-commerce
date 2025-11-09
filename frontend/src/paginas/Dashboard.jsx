import TemaColores from "../componentes/Tema";
import { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../contexto/ThemeContext";
import { useNavigate } from "react-router-dom";
import {
  getCategorias,
  getProductos,
  getProductoVariantes,
  getProductoImagenes,
  getSucursales,
  getStocks,
  getMovimientosStock,
  getClientes,
  getVentas,
  getVentaDetalles,
  getPagos,
  getUsuarios,
  getRoles,
} from "../api";
import { getContainerStyle, getButtonStyle } from "../utilidades/stilo";

function Dashboard() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  // Estados para cada tabla (si quieres mostrarlos más adelante)
  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const [productoVariantes, setProductoVariantes] = useState([]);
  const [productoImagenes, setProductoImagenes] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [movimientosStock, setMovimientosStock] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [ventas, setVentas] = useState([]);
  const [ventaDetalles, setVentaDetalles] = useState([]);
  const [pagos, setPagos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [roles, setRoles] = useState([]);


  const styleContainer = getContainerStyle(colors);
  const buttonStyle = getButtonStyle(colors);
  
  const tablas = [
    { label: "Categorías", path: "/categorias" },
    { label: "Productos", path: "/productos" },
    { label: "Variantes", path: "/producto_variantes" },
    { label: "Imágenes", path: "/producto_imagenes" },
    { label: "Sucursales", path: "/sucursales" },
    { label: "Stocks", path: "/stocks" },
    { label: "Mov. Stock", path: "/movimientos_stock" },
    { label: "Clientes", path: "/clientes" },
    { label: "Ventas", path: "/ventas" },
    { label: "Detalles Venta", path: "/venta_detalles" },
    { label: "Pagos", path: "/pagos" },
    { label: "Usuarios", path: "/usuarios" },
    { label: "Roles", path: "/roles" },
  ];

  return (
    <div style={styleContainer}>
      <h1 className="text-3xl font-bold mb-6">DASHBOARD - GESTIÓN</h1>

{/* Invocamos el componente TemaColores */}
      <TemaColores
        colores={colors}
        setcolores={setColors}
        theme={theme}
        setTheme={setTheme}
        StiloBoton={buttonStyle}
        VerBoton={false}
      />

      {/* Botones de navegación a las tablas */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "0.5rem",
        }}
      >
        {tablas.map((btn, idx) => (
          <button
            key={idx}
            onClick={() => navigate(btn.path)}
            style={buttonStyle}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.filter = "brightness(1.2)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.filter = "brightness(1)";
            }}
            onMouseDown={(e) => { e.target.style.transform = "scale(0.95)"; }}
            onMouseUp={(e) => { e.target.style.transform = "scale(1.05)"; }}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;