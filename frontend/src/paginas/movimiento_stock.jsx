import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import { 
  getMovimientosStock, 
  createMovimientoStock, 
  updateMovimientoStock, 
  deleteMovimientoStock,
  getSucursales,
  getProductoVariantes,
  getProductos
 
} from "../api";

function MovimientosStock() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [movimientos, setMovimientos] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [variantes, setVariantes] = useState([]);
  const [productos, setProductos] = useState([]);

  const [form, setForm] = useState({
    producto_variante: "",
    sucursal: "",
    tipo_movimiento: "",
    cantidad: 0,
    fecha: "",
  });
  const [editID, setEditID] = useState(null);

  useEffect(() => { cargarDatos(); }, []);
  const cargarDatos = async () => { 
    const data = await getMovimientosStock();
    const sucursalesData = await getSucursales();
    const variantesData = await getProductoVariantes();
    const productoData = await getProductos(); 
 
    setMovimientos(data); 
    setSucursales(sucursalesData);
    setVariantes(variantesData);
    setProductos(productoData);
  };

  const manejarCambio = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); };

  const enviar = async (e) => {
    e.preventDefault();
    if (editID === null) await createMovimientoStock(form);
    else await updateMovimientoStock(editID, form);
    setForm({ 
      producto_variante: "", 
      sucursal: "", 
      tipo_movimiento: "", 
      cantidad: 0, 
      fecha: "" 
    });
    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    producto_variante: "Producto Variante",
    sucursal: "Sucursal",
    tipo_movimiento: "Tipo de Movimiento",
    cantidad: "Cantidad",
    fecha: "Fecha"
  };

  const editar = (item) => { 
    setEditID(item.id); 
    setForm({ 
      producto_variante: item.producto_variante, 
      sucursal: item.sucursal, 
      tipo_movimiento: item.tipo_movimiento, 
      cantidad: item.cantidad, 
      fecha: item.fecha
    });
  };

  const eliminar = async (id) => { 
    if (window.confirm("¿Eliminar movimiento?")) { 
      await deleteMovimientoStock(id); 
      cargarDatos(); 
    } 
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "sucursalNombre", label: "Sucursal" },
    { key: "productonombre", label: "Producto Variante" },
    { key: "tipo_movimiento", label: "Tipo" },
    { key: "cantidad", label: "Cantidad" },
    { key: "fecha", label: "Fecha" },
    { key: "acciones", label: "Acciones" },
  ];

  const dataConAcciones = movimientos.map((m) => ({
    ...m,
    sucursalNombre: sucursales.find(
    s => s.id === (ventas.find(v => v.id === d.venta)?.sucursal)
  )?.nombre || "—",

  productonombre: productos.find(
    p => p.id === (variantes.find(p=> p.id === d.producto_variante )?.producto))?.nombre || "—",
  
    acciones: (
      <Acciones
        colors={colors}
        onEditar={() => editar(m)}
        onEliminar={() => eliminar(m.id)}
      />
    ),
  }));

  const dataOrdenada = dataConAcciones.sort((a, b) => a.id - b.id);

  return (
    <>
      <Helmet>
        <title>Movimiento Stock</title>
        <meta name="description" content="Gestión de Movimiento Stock" />
      </Helmet>
    <div style={{ ...getContainerStyle(colors), position: "relative" }}>
      <h1 className="text-2xl font-bold mb-4">Gestión de Movimientos de Stock</h1>

      <TemaColores
        colores={colors}
        setcolores={setColors}
        theme={theme}
        setTheme={setTheme}
        StiloBoton={getButtonStyle(colors)}
        VerBoton={true}
      />

      <form onSubmit={enviar} className="mb-4 p-4 rounded">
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

      <Tabla title="Listado de Movimientos" data={dataOrdenada} columns={columnas} />
    </div>
    </>
  );
}

export default MovimientosStock;
