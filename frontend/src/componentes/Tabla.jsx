// Tabla.jsx
import { useState } from "react";

function Tabla({ title, columns, data }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const ordenarDatos = (data) => {
    if (!sortConfig.key) return data;
    const sorted = [...data].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];

      // Manejar números y strings
      if (typeof aVal === "number" && typeof bVal === "number") {
        return aVal - bVal;
      }
      return String(aVal).localeCompare(String(bVal));
    });
    if (sortConfig.direction === "desc") sorted.reverse();
    return sorted;
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
    setSortConfig({ key, direction });
  };

  const sortedData = ordenarDatos(data);

  return (
    <div className="overflow-x-auto">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <table className="min-w-full border-collapse border border-gray-300 text-center">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => handleSort(col.key)}
                className="cursor-pointer border p-2 bg-gray-200 hover:bg-gray-300"
              >
                {col.label} {sortConfig.key === col.key ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-100">
              {columns.map((col) => (
                <td key={col.key} className="border p-2">
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Tabla;
