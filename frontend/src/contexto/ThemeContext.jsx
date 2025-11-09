import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

function hexToRgba(hex, alpha = 1) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light"); // light, dark, system
  const [colors, setColors] = useState({
    primary: "#f0f4f8",    // fondo
    secondary: "#000000",  // texto
    button: "#1d4ed8",     // botones
    opacityPrimary: 1,      // transparencia fondo
    opacitySecondary: 1,    // transparencia texto
    opacityButton: 1,       // transparencia botones
  });

  useEffect(() => {
    const root = document.documentElement;

    // Aplica RGBA con transparencia individual
    root.style.setProperty("--primary-color", hexToRgba(colors.primary, colors.opacityPrimary));
    root.style.setProperty("--secondary-color", hexToRgba(colors.secondary, colors.opacitySecondary));
    root.style.setProperty("--button-color", hexToRgba(colors.button, colors.opacityButton));

    // Tema del sistema
    if (theme === "system") {
      const darkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }

  }, [theme, colors]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colors, setColors }}>
      {children}
    </ThemeContext.Provider>
  );
}
