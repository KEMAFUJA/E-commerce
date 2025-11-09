import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import { 
  getVentas, 
  createVenta, 
  updateVenta, 
  deleteVenta,
  getClientes, 
  getSucursales
} from "../api";

function Ventas() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [ventas, setVentas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [editID, setEditID] = useState(null);
  const [form, setForm] = useState({
    cliente: "",
    sucursal: "",
    total: 0,
    tipo_pago: "",
    canal_venta: "",
    estado: "pendiente",
    estado_pago: "pendiente",
    fecha: "",
  });

  // Función de carga de datos
  const cargarDatos = async () => {
    const ventasData = await getVentas();
    const clientesData = await getClientes();
    const sucursalesData = await getSucursales();

    setVentas(ventasData);
    setClientes(clientesData);
    setSucursales(sucursalesData);
  };

  useEffect(() => { 
    cargarDatos(); 
  }, []);

  const manejarCambio = (e) => { 
    setForm({ ...form, [e.target.name]: e.target.value }); 
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (editID === null) await createVenta(form);
    else await updateVenta(editID, form);

    setForm({
      cliente: "",
      sucursal: "",
      total: 0,
      tipo_pago: "",
      canal_venta: "",
      estado: "pendiente",
      estado_pago: "pendiente",
      fecha: "",
    });

    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    cliente: "Cliente",
    sucursal: "Sucursal",
    total: "Total",
    tipo_pago: "Tipo de Pago",
    canal_venta: "Canal de Venta",
    estado: "Estado",
    estado_pago: "Estado del Pago",
    fecha: "Fecha",
  };
  const editar = (item) => {
    setEditID(item.id);
    setForm({
      cliente: item.cliente,
      sucursal: item.sucursal,
      total: item.total,
      tipo_pago: item.tipo_pago,
      canal_venta: item.canal_venta,
      estado: item.estado,
      estado_pago: item.estado_pago,
      fecha: item.fecha,
    });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar venta?")) {
      await deleteVenta(id);
      cargarDatos();
    }
  };

  const columnas = [
    { key: "id", label: "ID" },
    { key: "clienteNombre", label: "Cliente" },
    { key: "sucursalNombre", label: "Sucursal" },
    { key: "total", label: "Total" },
    { key: "tipo_pago", label: "Tipo Pago" },
    { key: "canal_venta", label: "Canal" },
    { key: "estado", label: "Estado" },
    { key: "estado_pago", label: "Estado Pago" },
    { key: "fecha", label: "Fecha" },
    { key: "acciones", label: "Acciones" },
  ];

  // Mapeo para mostrar nombres en la tabla
  const dataConAcciones = ventas.map((v) => ({
    ...v,
    clienteNombre: clientes.find(c => c.id === v.cliente)?.nombre || v.cliente,
    sucursalNombre: sucursales.find(s => s.id === v.sucursal)?.nombre || v.sucursal,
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
        <title>Ventas</title>
        <meta name="description" content="Gestión de Ventas" />
      </Helmet>
      <div style={{ ...getContainerStyle(colors), position: "relative" }}>
        <h1 className="text-2xl font-bold mb-4">Gestión de Ventas</h1>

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

        <Tabla title="Listado de Ventas" data={dataOrdenada} columns={columnas} />
      </div>
    </>
  );
}

export default Ventas;
