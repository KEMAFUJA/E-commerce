import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import { 
  getStocks, 
  createStock, 
  updateStock, 
  deleteStock,
  getSucursales,
  getProductoVariantes,
  getProductos
} from "../api";

function Stocks() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [stocks, setStocks] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [variantes, setVariantes] = useState([]);
  const [productos, setProductos] = useState([]);

  const [form, setForm] = useState({
    producto_variante: "",
    sucursal: "",
    cantidad: 0,
  });
  const [editID, setEditID] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    const data = await getStocks();
    const sucursalesData = await getSucursales();
    const variantesData = await getProductoVariantes();
    const productoData = await getProductos(); 
    
    setStocks(data);
    setSucursales(sucursalesData);
    setVariantes(variantesData);
    setProductos(productoData);    
  };

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (editID === null) await createStock(form);
    else await updateStock(editID, form);

    setForm({ 
      producto_variante: "", 
      sucursal: "", 
      cantidad: 0 });
    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    producto_variante: "Producto Variante",
    sucursal: "Sucursal",
    cantidad: "Cantidad",
  };

  const editar = (item) => {
    setEditID(item.id);
    setForm({
      producto_variante: item.producto_variante, 
      sucursal: item.sucursal, 
      cantidad: item.cantidad
    });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar stock?")) {
      await deleteStock(id);
      cargarDatos();
    }
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "productonombre", label: "Producto Variante" },
    { key: "sucursalNombre", label: "Sucursal" },
    { key: "cantidad", label: "Cantidad" },
    { key: "acciones", label: "Acciones" },
  ];

  const dataConAcciones = stocks.map((s) => ({
    ...s,
    sucursalNombre: sucursales.find(v => v.id === s.sucursal)?.nombre || "—",

  productonombre: productos.find(
    p => p.id === (variantes.find(p=> p.id === s.producto_variante )?.producto))?.nombre || "—",
    acciones: (
      <Acciones
        colors={colors}
        onEditar={() => editar(s)}
        onEliminar={() => eliminar(s.id)}
      />
    ),
  }));

  const dataOrdenada = dataConAcciones.sort((a, b) => a.id - b.id);

  return (
    <>
      <Helmet>
        <title>Stock</title>
        <meta name="description" content="Gestión de Stock" />
      </Helmet>
    <div style={{ ...getContainerStyle(colors), position: "relative" }}>
      <h1 className="text-2xl font-bold mb-4">Gestión de Stock</h1>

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

      <Tabla title="Listado de Stock" data={dataOrdenada} columns={columnas} />
    </div>
    </>
  );
}

export default Stocks;
