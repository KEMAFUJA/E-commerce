import React from "react";
import { getButtonStyle } from "../utilidades/stilo";

export default function Acciones({ colors, onEditar, onEliminar }) {
  return (
    <div className="flex gap-2">
      <button
        style={getButtonStyle(colors)}
        onClick={onEditar}
        onMouseEnter={e => (e.target.style.filter = "brightness(1.2)")}
        onMouseLeave={e => (e.target.style.filter = "brightness(1)")}
      >
        Editar
      </button>

      <button
        style={{ ...getButtonStyle(colors), backgroundColor: "#f56565" }}
        onClick={onEliminar}
        onMouseEnter={e => (e.target.style.filter = "brightness(1.2)")}
        onMouseLeave={e => (e.target.style.filter = "brightness(1)")}
      >
        Eliminar
      </button>
    </div>
  );
}
