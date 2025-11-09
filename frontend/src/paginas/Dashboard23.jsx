// Dashboard.jsx
import { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../contexto/ThemeContext";
import Tabla from "../componentes/Tabla";
import { getTablasConfig } from "./conf/tablas";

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

function Dashboard() {
  const { theme, setTheme, colors, setColors } = useContext(ThemeContext);
  const [tablaActiva, setTablaActiva] = useState("categorias");

  
  // Estados para cada tabla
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

  // Cargar datos
  useEffect(() => {
    getCategorias().then(setCategorias).catch(console.error);
    getProductos().then(setProductos).catch(console.error);
    getProductoVariantes().then(setProductoVariantes).catch(console.error);
    getProductoImagenes().then(setProductoImagenes).catch(console.error);
    getSucursales().then(setSucursales).catch(console.error);
    getStocks().then(setStocks).catch(console.error);
    getMovimientosStock().then(setMovimientosStock).catch(console.error);
    getClientes().then(setClientes).catch(console.error);
    getVentas().then(setVentas).catch(console.error);
    getVentaDetalles().then(setVentaDetalles).catch(console.error);
    getPagos().then(setPagos).catch(console.error);
    getUsuarios().then(setUsuarios).catch(console.error);
    getRoles().then(setRoles).catch(console.error);
  }, []);

  // Normalizar datos para tablas
  const productosData = productos.map(p => ({
    id: p.id,
    categoria: categorias.find(c => c.id === p.categoria)?.nombre || "—",
    nombre: p.nombre,
    descripcion: p.descripcion,
    codigo_base: p.codigo_base,
    precio_base: p.precio_base,
    estado: p.estado
  }));

  const productoVariantesData = productoVariantes.map(v => ({
    id: v.id,
    producto: productos.find(p => p.id === v.producto)?.nombre || "—",
    codigo: v.codigo,
    talla: v.talla,
    color: v.color,
    modelo: v.modelo,
    precio: v.precio,
    codigo_barras: v.codigo_barras
  }));

  const productoImagenesData = productoImagenes.map(img => ({
    id: img.id,
    producto: productos.find(p => p.id === img.producto)?.nombre || "—",
    imagen: <img src={img.url} alt={img.url} style={{ width: "100px", height: "100px", objectFit: "cover" }} />
  }));

  const stocksData = stocks.map(s => ({
    id: s.id,
    producto_variante: productoVariantes.find(v => v.id === s.producto_variante)?.codigo || "—",
    sucursal: sucursales.find(suc => suc.id === s.sucursal)?.nombre || "—",
    cantidad: s.cantidad
  }));

  const movimientosStockData = movimientosStock.map(m => ({
    id: m.id,
    producto_variante: productoVariantes.find(v => v.id === m.producto_variante)?.codigo || "—",
    sucursal: sucursales.find(s => s.id === m.sucursal)?.nombre || "—",
    tipo: m.tipo_movimiento,
    cantidad: m.cantidad,
    fecha: m.fecha
  }));

  const clientesData = clientes.map(c => ({
    id: c.id,
    nombre: c.nombre,
    apellido: c.apellido,
    email: c.email,
    telefono: c.telefono,
    documento: c.documento,
    direccion: c.direccion
  }));

  const ventasData = ventas.map(v => ({
    id: v.id,
    cliente: clientes.find(c => c.id === v.cliente)?.nombre || "—",
    sucursal: sucursales.find(s => s.id === v.sucursal)?.nombre || "—",
    total: v.total,
    tipo_pago: v.tipo_pago,
    canal: v.canal_venta,
    estado: v.estado,
    estado_pago: v.estado_pago,
    fecha: v.fecha
  }));

  const ventaDetallesData = ventaDetalles.map(vd => {
    const venta = ventas.find(v => v.id === vd.venta);
    return {
      id: vd.id,
      venta_id: vd.venta_id,
      cliente: venta ? clientes.find(c => c.id === venta.cliente)?.nombre || "—" : "—",
      sucursal: venta ? sucursales.find(s => s.id === venta.sucursal)?.nombre || "—" : "—",
      producto: productoVariantes.find(pv => pv.id === vd.producto_variante)?.codigo || "—",
      cantidad: vd.cantidad,
      precio: vd.precio,
      subtotal: vd.subtotal
    };
  });

  const pagosData = pagos.map(p => {
    const venta = ventas.find(v => v.id === p.venta);
    return {
      id: p.id,
      venta_id: p.venta,
      cliente: venta ? clientes.find(c => c.id === venta.cliente)?.nombre || "—" : "—",
      sucursal: venta ? sucursales.find(s => s.id === venta.sucursal)?.nombre || "—" : "—",
      monto: p.monto,
      fecha_pago: p.fecha_pago,
      metodo: p.metodo,
      estado: p.estado
    };
  });

  const rolesData = roles.map(r => ({
    id: r.id,
    nombre: r.nombre,
    permisos: r.permisos ? JSON.stringify(r.permisos) : "—"
  }));

  const usuariosData = usuarios.map(u => ({
    id: u.id,
    nombre: u.nombre,
    email: u.email,
    contraseña: u.password_hash,
    rol: roles.find(r => r.id === u.rol)?.nombre || "—"
  }));

  // Configuración de tablas usando función
  const tablasConfig = getTablasConfig({
    categorias, productosData, productoVariantesData, productoImagenesData,
    sucursales, stocksData, movimientosStockData, clientesData,
    ventasData, ventaDetallesData, pagosData, rolesData, usuariosData
  });

// Función para convertir #RRGGBB + opacidad a rgba()
function hexToRgba(hex, opacity = 1) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

// Usando la función en los estilos
const styleContainer = {
  backgroundColor: hexToRgba(colors.primary, colors.opacityPrimary),
  color: hexToRgba(colors.secondary, colors.opacitySecondary),
  minHeight: "100vh",
  padding: "1rem",
  transition: "all 0.3s",
};

const buttonStyle = {
  backgroundColor: hexToRgba(colors.button, colors.opacityButton),
  color: hexToRgba(colors.secondary, colors.opacitySecondary),
  padding: "0.5rem 1rem",
  borderRadius: "0.25rem",
  transition: "all 0.3s",
};



  return (

<div style={styleContainer}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Dashboard React + Django</h1>

      
      <div style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        <button onClick={() => setTheme("light")} style={buttonStyle}>Claro</button>
        <button onClick={() => setTheme("dark")} style={buttonStyle}>Oscuro</button>
        <button onClick={() => setTheme("system")} style={buttonStyle}>Sistema</button>
      </div>
            
      <div style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        <input type="color" value={colors.primary} onChange={e => setColors(prev => ({ ...prev, primary: e.target.value }))}/>
        <input type="color" value={colors.secondary} onChange={e => setColors(prev => ({ ...prev, secondary: e.target.value }))}/>
        <input type="color" value={colors.button} onChange={e => setColors(prev => ({ ...prev, button: e.target.value }))}/>
      </div>

      
      <div style={{ marginBottom: "1rem" }}>
        <label>Fondo: </label>
        <input type="range" min="0" max="1" step="0.01" value={colors.opacityPrimary} onChange={e => setColors(prev => ({ ...prev, opacityPrimary: e.target.value }))}/>
        <label>Texto: </label>
        <input type="range" min="0" max="1" step="0.01" value={colors.opacitySecondary} onChange={e => setColors(prev => ({ ...prev, opacitySecondary: e.target.value }))}/>
        <label>Botones: </label>
        <input type="range" min="0" max="1" step="0.01" value={colors.opacityButton} onChange={e => setColors(prev => ({ ...prev, opacityButton: e.target.value }))}/>
      </div>

      
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
        {Object.keys(tablasConfig).map(key => (
          <button key={key} onClick={() => setTablaActiva(key)} style={buttonStyle}>{tablasConfig[key].title}</button>
        ))}
      </div>

      
      {tablasConfig[tablaActiva].data.length > 0 ? (
        <Tabla
          title={tablasConfig[tablaActiva].title}
          columns={tablasConfig[tablaActiva].columns}
          data={tablasConfig[tablaActiva].data}
        />
      ) : (
        <p>Cargando {tablasConfig[tablaActiva].title.toLowerCase()}...</p>
      )}
    </div>    );
}

export default Dashboard;


    