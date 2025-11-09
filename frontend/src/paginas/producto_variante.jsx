import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import { 
  getProductoVariantes, 
  createProductoVariante, 
  updateProductoVariante, 
  deleteProductoVariante,
  getProductos 
} from "../api";

function ProductoVariantes() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [variantes, setVariantes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({
    producto: "",
    codigo: "",
    talla: "",
    color: "",
    modelo: "",
    precio: "",
    codigo_barras: "",
  });
  const [editID, setEditID] = useState(null);
  
  useEffect(() => { cargarDatos(); }, []);
  const cargarDatos = async () => { 
    const data = await getProductoVariantes(); 
    const productosData = await getProductos();
    setVariantes(data); 
    setProductos(productosData);
  };

  const manejarCambio = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); };

  const enviar = async (e) => {
    e.preventDefault();
    if (editID === null) await createProductoVariante(form);
    else await updateProductoVariante(editID, form);
    setForm({
      producto: "",
      codigo: "",
      talla: "",
      color: "",
      modelo: "",
      precio: "",
      codigo_barras: "",
    });
    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    producto: "Producto",
    codigo: "Código",
    talla: "Talla",
    color: "Color",
    modelo: "Modelo",
    precio: "Precio",
    codigo_barras: "Código Barras",
  };

  const editar = (item) => { 
    setEditID(item.id); 
    setForm({
      producto: item.producto,
      codigo: item.codigo,
      talla: item.talla,
      color: item.color,
      modelo: item.modelo,
      precio: item.precio,
      codigo_barras: item.codigo_barras,
    }); };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar variante?")) {
      await deleteProductoVariante(id);
      cargarDatos();
    }
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "producto", label: "Producto" },
    { key: "codigo", label: "Código" },
    { key: "talla", label: "Talla" },
    { key: "color", label: "Color" },
    { key: "modelo", label: "Modelo" },
    { key: "precio", label: "Precio" },
    { key: "codigo_barras", label: "Código Barras" },
    { key: "acciones", label: "Acciones" },
  ];

  const dataConAcciones = variantes.map((v) => ({
    ...v,
    producto: productos.find(p => p.id === v.producto)?.nombre || "—",
    acciones: (
      <Acciones
        colors={colors}
        onEditar={() => editar(v)}
        onEliminar={() => eliminar(v.id)}
      />
    ),
  }));

  const dataOrdenada = dataConAcciones.sort((a, b) => a.id - b.id);

  return (
    <>
      <Helmet>
        <title>Variantes de Producto</title>
        <meta name="description" content="Gestión de Variantes de Producto" />
      </Helmet>
    <div style={{ ...getContainerStyle(colors), position: "relative" }}>
      <h1 className="text-2xl font-bold mb-4">Gestión de Variantes de Producto</h1>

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

      <Tabla title="Listado de Variantes de Producto" data={dataOrdenada} columns={columnas} />
    </div>
    </>
  );
}

export default ProductoVariantes;
