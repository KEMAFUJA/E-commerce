import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import {
  getVentaDetalles,
  createVentaDetalle,
  updateVentaDetalle,
  deleteVentaDetalle,
  getVentas,
  getClientes,
  getSucursales,
  getProductoVariantes,
  getProductos
} from "../api";


function VentaDetalles() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [detalles, setDetalles] = useState([]);
  const [ventas, setVentas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [variantes, setVariantes] = useState([]);
  const [productos, setProductos] = useState([]);

  const [form, setForm] = useState({
    venta: "",
    productonombre: "",
    cantidad: 0,
    precio: 0,
    subtotal: 0
  });

  const [editID, setEditID] = useState(null);

  // cargar datos
  useEffect(() => { cargarDatos(); }, []);
  const cargarDatos = async () => {
    const data = await getVentaDetalles();
    const ventasData = await getVentas();
    const clientesData = await getClientes();
    const sucursalesData = await getSucursales();
    const variantesData = await getProductoVariantes();
    const productoData = await getProductos(); 

    setDetalles(data);
    setVentas(ventasData);
    setClientes(clientesData);
    setSucursales(sucursalesData);
    setVariantes(variantesData);
    setProductos(productoData);
  };

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (editID === null) await createVentaDetalle(form);
    else await updateVentaDetalle(editID, form);

    setForm({ 
      venta: "", 
      productonombre: "", 
      cantidad: 0, 
      precio: 0, 
      subtotal: 0 });
    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    venta: "Venta",
    productonombre: "Producto Variante",
    cantidad: "Cantidad",
    precio: "Precio",
    subtotal: "Subtotal"
  };

  const editar = (item) => {
    setEditID(item.id);
    setForm({
      venta: item.venta, 
      productonombre: item.producto_variante, 
      cantidad: item.cantidad,
      precio: item.precio, 
      subtotal: item.subtotal
     });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar detalle?")) {
      await deleteVentaDetalle(id);
      cargarDatos();
    }
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "venta", label: "Venta" },
    { key: "clienteNombre", label: "Cliente" },
    { key: "sucursalNombre", label: "Sucursal" },
    { key: "productonombre", label: "Producto Variante" },
    { key: "cantidad", label: "Cantidad" },
    { key: "precio", label: "Precio" },
    { key: "subtotal", label: "Subtotal" },
    { key: "acciones", label: "Acciones" }
  ];

  const dataConAcciones = detalles.map((d) => ({
    ...d,

    // venta obtenida dentro del objeto (una sola vez)
  clienteNombre: clientes.find(
    c => c.id === (ventas.find(v => v.id === d.venta)?.cliente)
  )?.nombre || "—",

  sucursalNombre: sucursales.find(
    s => s.id === (ventas.find(v => v.id === d.venta)?.sucursal)
  )?.nombre || "—",

  productonombre: productos.find(
    p => p.id === (variantes.find(p=> p.id === d.producto_variante )?.producto))?.nombre || "—",
    acciones: (
      <Acciones
        colors={colors}
        onEditar={() => editar(d)}
        onEliminar={() => eliminar(d.id)}
      />
    )
  }));

  const dataOrdenada = dataConAcciones.sort((a, b) => a.id - b.id);

  return (
    <>
      <Helmet>
        <title>Detalles de Ventas</title>
        <meta name="description" content="Gestión de Detalles de Ventas" />
      </Helmet>
    <div style={{ ...getContainerStyle(colors), position: "relative" }}>
      <h1 className="text-2xl font-bold mb-4">Gestión de Detalles de Ventas</h1>

      <TemaColores
        colores={colors}
        setcolores={setColors}
        theme={theme}
        setTheme={setTheme}
        StiloBoton={getButtonStyle(colors)}
        VerBoton={true}
      />

<form onSubmit={enviar} className="mb-4 p-4 rounded">
  {editID !== null && (
          <div className="mb-2">
            <label>ID</label>
            <input
              value={editID}
              disabled
              className="w-full p-2 rounded bg-gray-200"
            />
          </div>
        )}
  {Object.keys(form).map((k) => (
    <div className="mb-2" key={k}>
      <label>{etiquetas[k] || k}</label>
      <input
        name={k}
        value={form[k]}
        onChange={manejarCambio}
        className="w-full p-2 rounded"
        style={{
          backgroundColor: hexToRgba(colors.secondary, 0.05),
          color: hexToRgba(colors.secondary, colors.opacitySecondary),
        }}
        required
      />
    </div>
  ))}

  <button type="submit" style={getButtonStyle(colors)}>
    {editID === null ? "Crear" : "Actualizar"}
  </button>
</form>      

<Tabla
        title="Listado de Detalles"
        data={dataOrdenada}
        columns={columnas}
      />
    </div>
    </>
  );
}

export default VentaDetalles;
