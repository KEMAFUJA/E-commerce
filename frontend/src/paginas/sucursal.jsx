import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import {
  getSucursales,
  createSucursal,
  updateSucursal,
  deleteSucursal
} from "../api";

function Sucursales() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [sucursales, setSucursales] = useState([]);
  const [form, setForm] = useState({ 
    nombre: "", 
    ubicacion: "" 
  });
  const [editID, setEditID] = useState(null);

  useEffect(() => { cargarDatos(); }, []);

  const cargarDatos = async () => {
    const data = await getSucursales();
    setSucursales(data);
  };

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (editID === null) await createSucursal(form);
    else await updateSucursal(editID, form);

    setForm({ nombre: "", ubicacion: "" });
    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    nombre: "Nombre",
    ubicacion: "Ubicación"
  };

  const editar = (item) => {
    setEditID(item.id);
    // Solo llenamos el form con los campos editables
    setForm({
      nombre: item.nombre,
      ubicacion: item.ubicacion
    });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar sucursal?")) {
      await deleteSucursal(id);
      cargarDatos();
    }
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "nombre", label: "Nombre" },
    { key: "ubicacion", label: "Ubicación" },
    { key: "acciones", label: "Acciones" },
  ];

  const dataConAcciones = sucursales.map((s) => ({
    ...s,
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
  <title>Sucursales</title>
  <meta name="description" content="Gestión de Sucursales" />
</Helmet>

    <div style={{ ...getContainerStyle(colors), position: "relative" }}>
      <h1 className="text-2xl font-bold mb-4">Gestión de Sucursales</h1>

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


      <Tabla title="Listado de Sucursales" data={dataOrdenada} columns={columnas} />
    </div>
  </>
);
}

export default Sucursales;
