// styles.js
export function hexToRgba(hex, opacity = 1) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

// Devuelve estilos para el contenedor principal
export function getContainerStyle(colors) {
  return {
    backgroundColor: hexToRgba(colors.primary, colors.opacityPrimary),
    color: hexToRgba(colors.secondary, colors.opacitySecondary),
    minHeight: "100vh",
    padding: "2rem",
    transition: "all 0.3s",
  };
}

// Devuelve estilos para botones
export function getButtonStyle(colors) {
  return {
    backgroundColor: hexToRgba(colors.button, colors.opacityButton),
    color: hexToRgba(colors.secondary, colors.opacitySecondary),
    padding: "0.5rem 1rem",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s",
    
  };
}
