import Acciones from "../componentes/Accion";
import { hexToRgba, getContainerStyle, getButtonStyle } from "../utilidades/stilo";
import { Helmet } from "react-helmet-async";
import Tabla from "../componentes/Tabla";
import TemaColores from "../componentes/Tema";
import { ThemeContext } from "../contexto/ThemeContext";
import { useState, useEffect, useContext } from "react";

import { 
  getPagos, 
  createPago, 
  updatePago, 
  deletePago,
  getVentas,
  getClientes,
  getSucursales
} from "../api";

function Pagos() {
  const { colors, setColors, theme, setTheme } = useContext(ThemeContext);

  const [pagos, setPagos] = useState([]);
  const [ventas, setVentas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [editID, setEditID] = useState(null);
  const [form, setForm] = useState({
    venta: "",
    monto: 0,
    fecha_pago: "",
    metodo: "",
    estado: "procesado",
  });

  // Función para cargar todos los datos
  const cargarDatos = async () => {
    const pagosData = await getPagos();
    const ventasData = await getVentas();
    const clientesData = await getClientes();
    const sucursalesData = await getSucursales();

    setPagos(pagosData);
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

    if (editID === null) {
      await createPago(form);
    } else {
      await updatePago(editID, form);
    }

    // Resetear formulario
    setForm({ 
      venta: "", 
      monto: 0, 
      fecha_pago: "", 
      metodo: "", 
      estado: "procesado" });
    setEditID(null);
    cargarDatos();
  };

  const etiquetas = {
    venta: "Venta ID",
    monto: "Monto",
    fecha_pago: "Fecha de Pago",
    metodo: "Método",
    estado: "Estado",
  };
  const editar = (item) => {
    setEditID(item.id);
    setForm({
      venta: item.venta,
      monto: item.monto,
      fecha_pago: item.fecha_pago,
      metodo: item.metodo,
      estado: item.estado,
    });
  };

  const eliminar = async (id) => { 
    if (window.confirm("¿Eliminar pago?")) { 
      await deletePago(id); 
      cargarDatos(); 
    } 
  };

  // Columnas de la tabla
  const columnas = [
    { key: "id", label: "ID" },
    { key: "venta", label: "Venta" },
    { key: "clienteNombre", label: "Cliente" },
    { key: "sucursalNombre", label: "Sucursal" },
    { key: "monto", label: "Monto" },
    { key: "fecha_pago", label: "Fecha Pago" },
    { key: "metodo", label: "Método" },
    { key: "estado", label: "Estado" },
    { key: "acciones", label: "Acciones" },
  ];

  // Datos con nombres de cliente y sucursal y botones de acción
  const dataConAcciones = pagos.map(p => ({
  ...p,

  // venta obtenida dentro del objeto (una sola vez)
  clienteNombre: clientes.find(
    c => c.id === (ventas.find(v => v.id === p.venta)?.cliente)
  )?.nombre || "—",

  sucursalNombre: sucursales.find(
    s => s.id === (ventas.find(v => v.id === p.venta)?.sucursal)
  )?.nombre || "—",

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
        <title>Pagos</title>
        <meta name="description" content="Gestión de Pagos" />
      </Helmet>
      <div style={{ ...getContainerStyle(colors), position: "relative" }}>
        <h1 className="text-2xl font-bold mb-4">Gestión de Pagos</h1>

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

        <Tabla title="Listado de Pagos" data={dataOrdenada} columns={columnas} />
      </div>
    </>
  );
}

export default Pagos;
