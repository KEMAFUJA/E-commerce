export const getTablasConfig = ({
  categorias, productosData, productoVariantesData, productoImagenesData,
  sucursales, stocksData, movimientosStockData, clientesData,
  ventasData, ventaDetallesData, pagosData, rolesData, usuariosData
}) => ({
    categorias: { 
      title: "Categorías", 
      data: categorias, 
      columns: [
      { key: "id", label: "ID" },
      { key: "nombre", label: "Nombre" },
      { key: "descripcion", label: "Descripción" },
    ] },
    productos: { 
      title: "Productos", 
      data: productosData, 
      columns: [
      { key: "id", label: "ID" },
      { key: "categoria", label: "Categoría" },
      { key: "nombre", label: "Nombre" },
      { key: "descripcion", label: "Descripción" },
      { key: "codigo_base", label: "Código Base" },
      { key: "precio_base", label: "Precio Base" },
      { key: "estado", label: "Estado" },
    ] },
    productoVariantes: { 
      title: "Producto Variante", 
      data: productoVariantesData, 
      columns: [
      { key: "id", label: "ID" },
      { key: "producto", label: "Producto" },
      { key: "codigo", label: "Código" },
      { key: "talla", label: "Talla" },
      { key: "color", label: "Color" },
      { key: "modelo", label: "Modelo" },
      { key: "precio", label: "Precio" },
      { key: "codigo_barras", label: "Código Barras" },
    ] },
    productoImagenes: { 
      title: "Producto Imágenes", 
      data: productoImagenesData, 
      columns: [
      { key: "id", label: "ID" },
      { key: "producto", label: "Producto" },
      { key: "imagen", label: "Imagen" },
    ] },
    sucursales: {
      title: "Sucursales", 
      data: sucursales,
      columns: [
        { key: "id", label: "ID" },
        { key: "nombre", label: "Nombre" },
        { key: "ubicacion", label: "Ubicación" },
      ],
    },
    stocks: {
      title: "Stocks",
      data: stocksData,
      columns: [
        { key: "id", label: "ID" },
        { key: "producto_variante", label: "Producto Variante" },
        { key: "sucursal", label: "Sucursal" },
        { key: "cantidad", label: "Cantidad" },
      ],
    },
    movimientosStock: {
      title: "Movimientos de Stock",
      data: movimientosStockData,
      columns: [
        { key: "id", label: "ID" },
        { key: "producto_variante", label: "Producto Variante" },
        { key: "sucursal", label: "Sucursal" },
        { key: "tipo", label: "Tipo" },
        { key: "cantidad", label: "Cantidad" },
        { key: "fecha", label: "Fecha" },
      ],
    },
    clientes: {
      title: "Clientes",
      data: clientesData,
      columns: [
        { key: "id", label: "ID" },
        { key: "nombre", label: "Nombre" },
        { key: "apellido", label: "Apellido" },
        { key: "email", label: "Email" },
        { key: "telefono", label: "Teléfono" },
        { key: "documento", label: "Documento" },
        { key: "direccion", label: "Dirección" },
      ],
    },
    ventas: {
      title: "Ventas",
      data: ventasData,
      columns: [
        { key: "id", label: "ID" },
        { key: "cliente", label: "Cliente" },
        { key: "sucursal", label: "Sucursal" },
        { key: "total", label: "Total" },
        { key: "tipo_pago", label: "Tipo Pago" },
        { key: "canal", label: "Canal" },
        { key: "estado", label: "Estado" },
        { key: "estado_pago", label: "Estado Pago" },
        { key: "fecha", label: "Fecha" },
      ],
    },
    ventaDetalles: {
      title: "Detalles de Ventas",
      data: ventaDetallesData,
      columns: [
        { key: "id", label: "ID" },
        { key: "venta_id", label: "Factura" },
        { key: "cliente", label: "Cliente" },
        { key: "sucursal", label: "Sucursal" },
        { key: "producto", label: "Producto" },
        { key: "cantidad", label: "Cantidad" },
        { key: "precio", label: "Precio" },
        { key: "subtotal", label: "Sub Total" },
      ],
    },
    pagos: {
      title: "Pagos",
      data: pagosData,
      columns: [
        { key: "id", label: "ID" },
        { key: "venta_id", label: "Factura" },
        { key: "cliente", label: "Cliente" },
        { key: "sucursal", label: "Sucursal" },
        { key: "monto", label: "Monto" },
        { key: "fecha_pago", label: "Fecha Pago" },
        { key: "metodo", label: "Método" },
        { key: "estado", label: "Estado" },
      ],
    },
    roles: { 
      title: "Roles", 
      data: rolesData, 
      columns: [
      { key: "id", label: "ID" },
      { key: "nombre", label: "Nombre" },
      { key: "permisos", label: "Permisos" },
    ] },
    usuarios: { 
      title: "Usuarios", 
      data: usuariosData, 
      columns: [
      { key: "id", label: "ID" },
      { key: "rol", label: "Rol" },
      { key: "nombre", label: "Nombre" },
      { key: "email", label: "Email" },
      { key: "contraseña", label: "Contraseña" },
    ] },
  });