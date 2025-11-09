import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import { 
  getRoles, 
  createRol, 
  updateRol, 
  deleteRol 
} from "../api";

function Roles() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    permisos: "{}"
  });
  const [editID, setEditID] = useState(null);

  // Etiquetas para los campos del formulario
  const etiquetas = {
    nombre: "Nombre del Rol",
    permisos: "Permisos (JSON)",
  };

  useEffect(() => { cargarDatos(); }, []);

  const cargarDatos = async () => {
    const data = await getRoles();
    setRoles(data);
  };

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviar = async (e) => {
    e.preventDefault();

    // validar JSON de permisos
    let permisosParsed;
    try {
      permisosParsed = JSON.parse(form.permisos);
    } catch (error) {
      alert("❌ El campo 'permisos' no contiene un JSON válido.");
      return;
    }

    // preparar datos para enviar al backend
    const rolData = {
      nombre: form.nombre,
      permisos: permisosParsed
    };

    if (editID === null) await createRol(rolData);
    else await updateRol(editID, rolData);

    setForm({ nombre: "", permisos: "{}" });
    setEditID(null);
    cargarDatos();
  };

  const editar = (item) => {
    setEditID(item.id);
    setForm({
      nombre: item.nombre,
      permisos: JSON.stringify(item.permisos, null, 2)
    });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar rol?")) {
      await deleteRol(id);
      cargarDatos();
    }
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "nombre", label: "Nombre" },
    { key: "permisos", label: "Permisos" },
    { key: "acciones", label: "Acciones" },
  ];

  const dataConAcciones = roles.map(r => ({
    ...r,
    permisos: JSON.stringify(r.permisos, null, 2),
    acciones: (
      <Acciones
        colors={colors}
        onEditar={() => editar(r)}
        onEliminar={() => eliminar(r.id)}
      />
    )
  }));

  return (
    <>
      <Helmet>
        <title>Roles</title>
        <meta name="description" content="Gestión de Roles" />
      </Helmet>
      <div style={{ ...getContainerStyle(colors), position: "relative" }}>
        <h1 className="text-2xl font-bold mb-4">Gestión de Roles</h1>

        <TemaColores
          colores={colors}
          setcolores={setColors}
          theme={theme}
          setTheme={setTheme}
          StiloBoton={getButtonStyle(colors)}
          VerBoton={true}
        />

        {/* Formulario */}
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
              {k === "permisos" ? (
                <textarea
                  name={k}
                  value={form[k]}
                  onChange={manejarCambio}
                  rows={5}
                  className="w-full p-2 rounded font-mono"
                  style={{
                    backgroundColor: hexToRgba(colors.secondary, 0.05),
                    color: hexToRgba(colors.secondary, colors.opacitySecondary),
                  }}
                  required
                />
              ) : (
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
              )}
            </div>
          ))}

          <button type="submit" style={getButtonStyle(colors)}>
            {editID === null ? "Crear" : "Actualizar"}
          </button>
        </form>

        {/* Tabla */}
        <Tabla 
          title="Listado de Roles"
          data={dataConAcciones}
          columns={columnas}
        />
      </div>
    </>
  );
}

export default Roles;
