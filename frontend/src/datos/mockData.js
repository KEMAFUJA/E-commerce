export const categorias = [
  { id: 1, nombre: "Ropa", descripcion: "Camisetas, pantalones, etc." },
  { id: 2, nombre: "Accesorios", descripcion: "Gorras, relojes, etc." },
];

export const productos = [
  { id: 1, categoria_id: 1, nombre: "Camiseta Azul", descripcion: "Algodón 100%", codigo_base: "CAM-AZ", precio_base: 20, estado: "activo" },
  { id: 2, categoria_id: 2, nombre: "Reloj Digital", descripcion: "Resistente al agua", codigo_base: "REL-DIG", precio_base: 50, estado: "activo" },
];

export const productoVariantes = [
  { id: 1, producto_id: 1, codigo: "CAM-AZ-S", talla: "S", color: "Azul", modelo: "Verano", precio: 20, codigo_barras: "12345" },
  { id: 2, producto_id: 1, codigo: "CAM-AZ-M", talla: "M", color: "Azul", modelo: "Verano", precio: 22, codigo_barras: "12346" },
];

export const sucursales = [
  { id: 1, nombre: "Sucursal Centro", ubicacion: "Av. Principal #123" },
  { id: 2, nombre: "Sucursal Norte", ubicacion: "Calle Norte #456" },
];

export const stocks = [
  { id: 1, producto_variante_id: 1, sucursal_id: 1, cantidad: 10 },
  { id: 2, producto_variante_id: 2, sucursal_id: 1, cantidad: 5 },
];

export const clientes = [
  { id: 1, nombre: "Juan", apellido: "Pérez", email: "juan@example.com", telefono: "12345678", documento: "123456", direccion: "Calle Falsa 123" },
];

export const ventas = [
  { id: 1, cliente_id: 1, sucursal_id: 1, total: 42, tipo_pago: "contado", canal_venta: "tienda", estado: "pendiente", estado_pago: "pendiente", fecha: "2025-11-02" },
];

export const ventaDetalles = [
  { id: 1, venta_id: 1, producto_variante_id: 1, cantidad: 1, precio: 20, subtotal: 20 },
  { id: 2, venta_id: 1, producto_variante_id: 2, cantidad: 1, precio: 22, subtotal: 22 },
];
