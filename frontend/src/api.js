import axios from "axios";
const API_URL = "http://localhost:8000";

// ================= CATEGORIAS =================
export const getCategorias = async () => {
  const res = await axios.get(`${API_URL}/categorias/`);
  return res.data;
};

export const createCategoria = async (data) => {
  const res = await axios.post(`${API_URL}/categorias/`, data);
  return res.data;
};

export const updateCategoria = async (id, data) => {
  const res = await axios.put(`${API_URL}/categorias/${id}/`, data);
  return res.data;
};

export const deleteCategoria = async (id) => {
  const res = await axios.delete(`${API_URL}/categorias/${id}/`);
  return res.data;
};

// ================= PRODUCTOS =================
export const getProductos = async () => {
  const res = await axios.get(`${API_URL}/productos/`);
  return res.data;
};

export const createProducto = async (data) => {
  const res = await axios.post(`${API_URL}/productos/`, data);
  return res.data;
};

export const updateProducto = async (id, data) => {
  const res = await axios.put(`${API_URL}/productos/${id}/`, data);
  return res.data;
};

export const deleteProducto = async (id) => {
  const res = await axios.delete(`${API_URL}/productos/${id}/`);
  return res.data;
};

// ================= PRODUCTO VARIANTES =================
export const getProductoVariantes = async () => {
  const res = await axios.get(`${API_URL}/producto_variantes/`);
  return res.data;
};

export const createProductoVariante = async (data) => {
  const res = await axios.post(`${API_URL}/producto_variantes/`, data);
  return res.data;
};

export const updateProductoVariante = async (id, data) => {
  const res = await axios.put(`${API_URL}/producto_variantes/${id}/`, data);
  return res.data;
};

export const deleteProductoVariante = async (id) => {
  const res = await axios.delete(`${API_URL}/producto_variantes/${id}/`);
  return res.data;
};

// ================= PRODUCTO IMAGENES =================
export const getProductoImagenes = async () => {
  const res = await axios.get(`${API_URL}/producto_imagenes/`);
  return res.data;
};

export const createProductoImagen = async (data) => {
  const res = await axios.post(`${API_URL}/producto_imagenes/`, data);
  return res.data;
};

export const updateProductoImagen = async (id, data) => {
  const res = await axios.put(`${API_URL}/producto_imagenes/${id}/`, data);
  return res.data;
};

export const deleteProductoImagen = async (id) => {
  const res = await axios.delete(`${API_URL}/producto_imagenes/${id}/`);
  return res.data;
};

// ================= SUCURSALES =================
export const getSucursales = async () => {
  const res = await axios.get(`${API_URL}/sucursales/`);
  return res.data;
};

export const createSucursal = async (data) => {
  const res = await axios.post(`${API_URL}/sucursales/`, data);
  return res.data;
};

export const updateSucursal = async (id, data) => {
  const res = await axios.put(`${API_URL}/sucursales/${id}/`, data);
  return res.data;
};

export const deleteSucursal = async (id) => {
  const res = await axios.delete(`${API_URL}/sucursales/${id}/`);
  return res.data;
};

// ================= STOCK =================
export const getStocks = async () => {
  const res = await axios.get(`${API_URL}/stocks/`);
  return res.data;
};

export const createStock = async (data) => {
  const res = await axios.post(`${API_URL}/stocks/`, data);
  return res.data;
};

export const updateStock = async (id, data) => {
  const res = await axios.put(`${API_URL}/stocks/${id}/`, data);
  return res.data;
};

export const deleteStock = async (id) => {
  const res = await axios.delete(`${API_URL}/stocks/${id}/`);
  return res.data;
};

// ================= MOVIMIENTOS STOCK =================
export const getMovimientosStock = async () => {
  const res = await axios.get(`${API_URL}/movimientos_stock/`);
  return res.data;
};

export const createMovimientoStock = async (data) => {
  const res = await axios.post(`${API_URL}/movimientos_stock/`, data);
  return res.data;
};

export const updateMovimientoStock = async (id, data) => {
  const res = await axios.put(`${API_URL}/movimientos_stock/${id}/`, data);
  return res.data;
};

export const deleteMovimientoStock = async (id) => {
  const res = await axios.delete(`${API_URL}/movimientos_stock/${id}/`);
  return res.data;
};

// ================= CLIENTES =================
export const getClientes = async () => {
  const res = await axios.get(`${API_URL}/clientes/`);
  return res.data;
};

export const createCliente = async (data) => {
  const res = await axios.post(`${API_URL}/clientes/`, data);
  return res.data;
};

export const updateCliente = async (id, data) => {
  const res = await axios.put(`${API_URL}/clientes/${id}/`, data);
  return res.data;
};

export const deleteCliente = async (id) => {
  const res = await axios.delete(`${API_URL}/clientes/${id}/`);
  return res.data;
};

// ================= VENTAS =================
export const getVentas = async () => {
  const res = await axios.get(`${API_URL}/ventas/`);
  return res.data;
};

export const createVenta = async (data) => {
  const res = await axios.post(`${API_URL}/ventas/`, data);
  return res.data;
};

export const updateVenta = async (id, data) => {
  const res = await axios.put(`${API_URL}/ventas/${id}/`, data);
  return res.data;
};

export const deleteVenta = async (id) => {
  const res = await axios.delete(`${API_URL}/ventas/${id}/`);
  return res.data;
};

// ================= VENTA DETALLES =================
export const getVentaDetalles = async () => {
  const res = await axios.get(`${API_URL}/venta_detalles/`);
  return res.data;
};

export const createVentaDetalle = async (data) => {
  const res = await axios.post(`${API_URL}/venta_detalles/`, data);
  return res.data;
};

export const updateVentaDetalle = async (id, data) => {
  const res = await axios.put(`${API_URL}/venta_detalles/${id}/`, data);
  return res.data;
};

export const deleteVentaDetalle = async (id) => {
  const res = await axios.delete(`${API_URL}/venta_detalles/${id}/`);
  return res.data;
};

// ================= PAGOS =================
export const getPagos = async () => {
  const res = await axios.get(`${API_URL}/pagos/`);
  return res.data;
};

export const createPago = async (data) => {
  const res = await axios.post(`${API_URL}/pagos/`, data);
  return res.data;
};

export const updatePago = async (id, data) => {
  const res = await axios.put(`${API_URL}/pagos/${id}/`, data);
  return res.data;
};

export const deletePago = async (id) => {
  const res = await axios.delete(`${API_URL}/pagos/${id}/`);
  return res.data;
};

// ================= ROLES =================
export const getRoles = async () => {
  const res = await axios.get(`${API_URL}/roles/`);
  return res.data;
};

export const createRol = async (data) => {
  const res = await axios.post(`${API_URL}/roles/`, data);
  return res.data;
};

export const updateRol = async (id, data) => {
  const res = await axios.put(`${API_URL}/roles/${id}/`, data);
  return res.data;
};

export const deleteRol = async (id) => {
  const res = await axios.delete(`${API_URL}/roles/${id}/`);
  return res.data;
};

// ================= USUARIOS =================
export const getUsuarios = async () => {
  const res = await axios.get(`${API_URL}/usuarios/`);
  return res.data;
};

export const createUsuario = async (data) => {
  const res = await axios.post(`${API_URL}/usuarios/`, data);
  return res.data;
};

export const updateUsuario = async (id, data) => {
  const res = await axios.put(`${API_URL}/usuarios/${id}/`, data);
  return res.data;
};

export const deleteUsuario = async (id) => {
  const res = await axios.delete(`${API_URL}/usuarios/${id}/`);
  return res.data;
};
