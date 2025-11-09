import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import { 
  getUsuarios, 
  createUsuario, 
  updateUsuario, 
  deleteUsuario,
  getRoles 
} from "../api";

function Usuarios() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [usuarios, setUsuarios] = useState([]);
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password_hash: "",
    rol: ""
  });

  const [editID, setEditID] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    const data = await getUsuarios();
    const rolData = await getRoles();
    setUsuarios(data);
    setRoles(rolData);
  };

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (editID === null) await createUsuario(form);
    else await updateUsuario(editID, form);

    setForm({ 
      nombre: "", 
      email: "", 
      password_hash: "", 
      rol: "" });
    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    nombre: "Nombre",
    email: "Correo",
    password_hash: "Contraseña",
    rol: "Rol"
  };

  const editar = (item) => {
    setEditID(item.id);
    setForm({
      nombre: item.nombre, 
      email: item.email, 
      password_hash: item.password_hash, 
      rol: item.rol
    });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar usuario?")) {
      await deleteUsuario(id);
      cargarDatos();
    }
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "nombre", label: "Nombre" },
    { key: "email", label: "Email" },
    { key: "rolnombre", label: "Rol" },
    { key: "acciones", label: "Acciones" },
  ];

  const dataConAcciones = usuarios.map((u) => ({
    ...u,
    rolnombre: roles.find(v => v.id === u.rol)?.nombre || "—",
    acciones: (
      <Acciones
        colors={colors}
        onEditar={() => editar(u)}
        onEliminar={() => eliminar(u.id)}
      />
    ),
  }));

  const dataOrdenada = dataConAcciones.sort((a, b) => a.id - b.id);

  return (
    <>
      <Helmet>
        <title>Usuarios</title>
        <meta name="description" content="Gestión de Usuarios" />
      </Helmet>
    <div style={{ ...getContainerStyle(colors), position: "relative" }}>
      <h1 className="text-2xl font-bold mb-4">Gestión de Usuarios</h1>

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

      <Tabla title="Listado de Usuarios" data={dataOrdenada} columns={columnas} />
    </div>
    </>
  );
}

export default Usuarios;
