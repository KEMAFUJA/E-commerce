import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import { 
  getProductos, 
  createProducto, 
  updateProducto, 
  deleteProducto,
  getCategorias
} from "../api";

function Productos() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [editID, setEditID] = useState(null);
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    categoria: "",
    codigo_base: "",
    precio_base: "",
    estado: "activo",
  });

  // Cargar productos y categorías
  const cargarDatos = async () => {
    const productosData = await getProductos();
    const categoriasData = await getCategorias();

    setProductos(productosData);
    setCategorias(categoriasData);
  };

  useEffect(() => { cargarDatos(); }, []);

  const manejarCambio = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); };

  const enviar = async (e) => {
    e.preventDefault();
    if (editID === null) await createProducto(form);
    else await updateProducto(editID, form);

    setForm({ 
      nombre: "", 
      descripcion: "", 
      categoria: "", 
      codigo_base: "", 
      precio_base: "", 
      estado: "activo" 
    });
    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    nombre: "Nombre",
    descripcion: "Descripción",
    categoria: "Categoría",
    codigo_base: "Código Base",
    precio_base: "Precio Base",
    estado: "Estado",
  };

  const editar = (item) => {
    setEditID(item.id);
    setForm({ 
      nombre: item.nombre, 
      descripcion: item.descripcion, 
      categoria: item.categoria, 
      codigo_base: item.codigo_base, 
      precio_base: item.precio_base, 
      estado: item.estado 
    });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar el producto?")) {
      await deleteProducto(id);
      cargarDatos();
    }
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "nombre", label: "Nombre" },
    { key: "descripcion", label: "Descripción" },
    { key: "categoriaNombre", label: "Categoría" },
    { key: "codigo_base", label: "Código Base" },
    { key: "precio_base", label: "Precio Base" },
    { key: "estado", label: "Estado" },
    { key: "acciones", label: "Acciones" },
  ];

  // Mapear categoría_id a nombre
  const dataConAcciones = productos.map((p) => ({
    ...p,
    categoriaNombre: categorias.find(c => c.id === p.categoria)?.nombre || "—",
    acciones: (
      <Acciones
        colors={colors}
        onEditar={() => editar(p)}
        onEliminar={() => eliminar(p.id)}
      />
    ),
  }));

  const dataOrdenada = dataConAcciones.sort((a, b) => a.id - b.id);

  return (
    <>
      <Helmet>
        <title>Productos</title>
        <meta name="description" content="Gestión de Productos" />
      </Helmet>
      <div style={{ ...getContainerStyle(colors), position: "relative" }}>
        <h1 className="text-2xl font-bold mb-4">Gestión de Productos</h1>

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

        <Tabla title="Listado de Productos" data={dataOrdenada} columns={columnas} />
      </div>
    </>
  );
}

export default Productos;
