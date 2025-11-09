function Tarjeta({ title, value, color }) {
  const colorMap = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    purple: "bg-purple-500",
    yellow: "bg-yellow-500",
  };

  return (
    <div className={`p-4 rounded shadow ${colorMap[color]} text-white`}>
      <h2 className="text-lg">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

export default Tarjeta;
