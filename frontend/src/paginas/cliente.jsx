import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import { 
  getClientes, 
  createCliente, 
  updateCliente, 
  deleteCliente 
} from "../api";

function Clientes() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    documento: "",
    direccion: "",
  });
  const [editID, setEditID] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    const data = await getClientes();
    setClientes(data);
  };

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (editID === null) await createCliente(form);
    else await updateCliente(editID, form);
    setForm({ nombre: "", apellido: "", email: "", telefono: "", documento: "", direccion: "" });
    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    nombre: "Nombre",
    apellido: "Apellido",
    email: "Correo Electrónico",
    telefono: "Teléfono",
    documento: "Documento",
    direccion: "Dirección"
  };

  const editar = (item) => {
    setEditID(item.id);
    setForm({ 
      nombre: item.nombre,
      apellido: item.apellido,
      email: item.email,
      telefono: item.telefono,
      documento: item.documento,
      direccion: item.direccion,
    });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar cliente?")) {
      await deleteCliente(id);
      cargarDatos();
    }
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "nombre", label: "Nombre" },
    { key: "apellido", label: "Apellido" },
    { key: "email", label: "Email" },
    { key: "telefono", label: "Teléfono" },
    { key: "documento", label: "Documento" },
    { key: "direccion", label: "Dirección" },
    { key: "acciones", label: "Acciones" },
  ];

  const dataConAcciones = clientes.map((c) => ({
    ...c,
    acciones: (
      <Acciones
        colors={colors}
        onEditar={() => editar(c)}
        onEliminar={() => eliminar(c.id)}
      />
    ),
  }));

  const dataOrdenada = dataConAcciones.sort((a, b) => a.id - b.id);

  return (
    <>
  <Helmet>
    <title>Clientes</title>
    <meta name="description" content="Gestión de Sucursales" />
  </Helmet>
  
    <div style={{ ...getContainerStyle(colors), position: "relative" }}>
      <h1 className="text-2xl font-bold mb-4">Gestión de Clientes</h1>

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


      <Tabla title="Listado de Clientes" data={dataOrdenada} columns={columnas} />
    </div>
    </>
  );
}

export default Clientes;
