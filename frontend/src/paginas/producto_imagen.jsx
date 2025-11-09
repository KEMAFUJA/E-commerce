import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import { 
  getProductoImagenes, 
  createProductoImagen, 
  updateProductoImagen, 
  deleteProductoImagen,
  getProductos
} from "../api";

function ProductoImagenes() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [imagenes, setImagenes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ 
    producto: "", 
    url: "" 
  });
  const [editID, setEditID] = useState(null);

  // Cargar imágenes y productos
  const cargarDatos = async () => { 
    const imagenesData = await getProductoImagenes(); 
    const productosData = await getProductos();
    setImagenes(imagenesData); 
    setProductos(productosData);
  };

  useEffect(() => { cargarDatos(); }, []);

  const manejarCambio = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); };

  const enviar = async (e) => {
    e.preventDefault();
    if (editID === null) await createProductoImagen(form);
    else await updateProductoImagen(editID, form);
    setForm({ 
      producto: "", 
      url: "" });
    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    producto: "Producto",
    url: "Url"
  };

  const editar = (item) => { 
    setEditID(item.id); 
    setForm({
      producto: item.producto,
      url: item.url
    }); 
  };

  const eliminar = async (id) => { 
    if (window.confirm("¿Eliminar imagen?")) { 
      await deleteProductoImagen(id); 
      cargarDatos(); 
    } 
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "productoNombre", label: "Producto" },
    { key: "url", label: "Imagen" },
    { key: "acciones", label: "Acciones" },
  ];

  // Mapear ID de producto a nombre
  const dataConAcciones = imagenes.map((img) => ({
    ...img,
    productoNombre: productos.find(p => p.id === img.producto)?.nombre || "—",
    url: (
      <img 
        src={img.url} 
        alt={`Producto ${img.producto}`} 
        style={{ width: "100px", height: "auto", borderRadius: "8px" }} 
      />
    ),
    acciones: (
      <Acciones
        colors={colors}
        onEditar={() => editar(img)}
        onEliminar={() => eliminar(img.id)}
      />
    ),
  }));

  const dataOrdenada = dataConAcciones.sort((a, b) => a.id - b.id);

  return (
    <>
      <Helmet>
        <title>Imágenes de Productos</title>
        <meta name="description" content="Gestión de Imágenes de Productos" />
      </Helmet>
      <div style={{ ...getContainerStyle(colors), position: "relative" }}>
        <h1 className="text-2xl font-bold mb-4">Gestión de Imágenes de Productos</h1>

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

        <Tabla title="Listado de Imágenes" data={dataOrdenada} columns={columnas} />
      </div>
    </>
  );
}

export default ProductoImagenes;
