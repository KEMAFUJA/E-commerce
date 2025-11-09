import React from "react";
import { useNavigate } from "react-router-dom";

// Componente BotonAtras
export function BotonAtras({ StiloBoton }) {
  const navigate = useNavigate();

  return (
    <button
      style={{
        ...StiloBoton,
        position: "absolute",
        top: "1rem",
        right: "1rem",
      }}
      onClick={() => navigate("/")}
      onMouseEnter={(e) => (e.target.style.filter = "brightness(1.2)")}
      onMouseLeave={(e) => (e.target.style.filter = "brightness(1)")}
    >
      Volver al Dashboard
    </button>
  );
}

// Componente principal TemaColores
export default function TemaColores({
  colores,
  setcolores,
  theme,
  setTheme,
  StiloBoton,
  VerBoton = false,
}) {
  return (
    <>
      {/* Botón Volver opcional */}
      {VerBoton && <BotonAtras StiloBoton={StiloBoton} />}

      {/* Selector de Tema */}
      <div
        className="flex gap-2 flex-wrap mb-4"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "1rem",
          marginBottom: "1rem",
        }}
      >
        <button style={StiloBoton} onClick={() => setTheme("light")}>
          Claro
        </button>
        <button style={StiloBoton} onClick={() => setTheme("dark")}>
          Oscuro
        </button>
        <button style={StiloBoton} onClick={() => setTheme("system")}>
          Sistema
        </button>
      </div>

      {/* Selector de Colores */}
      <div
        className="flex gap-4 flex-wrap mb-4"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "1rem",
          marginBottom: "1rem",
        }}
      >
        {/* Fondo */}
        <div>
          <label>Fondo:</label>
          <input
            type="color"
            value={colores.primary}
            onChange={(e) => setcolores((prev) => ({ ...prev, primary: e.target.value }))}
          />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={colores.opacityPrimary}
            onChange={(e) => setcolores((prev) => ({ ...prev, opacityPrimary: e.target.value }))}
          />
        </div>

        {/* Texto */}
        <div>
          <label>Texto:</label>
          <input
            type="color"
            value={colores.secondary}
            onChange={(e) => setcolores((prev) => ({ ...prev, secondary: e.target.value }))}
          />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={colores.opacitySecondary}
            onChange={(e) => setcolores((prev) => ({ ...prev, opacitySecondary: e.target.value }))}
          />
        </div>

        {/* Botones */}
        <div>
          <label>Botones:</label>
          <input
            type="color"
            value={colores.button}
            onChange={(e) => setcolores((prev) => ({ ...prev, button: e.target.value }))}
          />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={colores.opacityButton}
            onChange={(e) => setcolores((prev) => ({ ...prev, opacityButton: e.target.value }))}
          />
        </div>
      </div>
    </>
  );
}
