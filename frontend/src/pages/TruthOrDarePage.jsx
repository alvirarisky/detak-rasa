// src/pages/TruthOrDarePage.jsx
import { Link } from "react-router-dom";

function TruthOrDarePage() {
  const levels = [
    {
      name: "Santai",
      color: "#81b29a",
      description: "Pemanasan dengan pertanyaan ringan dan jenaka.",
    },
    {
      name: "Romantis",
      color: "#e07a5f",
      description: "Mendekatkan hati dengan kata-kata manis.",
    },
    {
      name: "Wild",
      color: "#f2cc8f",
      description: "Level dewasa untuk tantangan yang lebih berani.",
    },
  ];

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundColor: "#242424",
        color: "#f4f1de",
        minHeight: "100vh",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1>Pilih Level Truth or Dare</h1>
      <p style={{ marginBottom: "3rem" }}>Siap untuk memulai petualangan?</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem",
          maxWidth: "900px",
          margin: "auto",
        }}
      >
        {levels.map((level) => (
          <Link
            key={level.name}
            to={`/game/truth-or-dare/setup?level=${level.name.toLowerCase()}`}
            style={{
              ...cardStyle,
              backgroundColor: level.color,
              color: "#3d405b", // Teks jadi gelap biar kontras
            }}
          >
            <h2>{level.name}</h2>
            <p>{level.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

const cardStyle = {
  padding: "2rem 1.5rem",
  borderRadius: "12px",
  textDecoration: "none",
  transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
  cursor: "pointer",
  display: "block",
};

cardStyle[":hover"] = {
  transform: "translateY(-8px)",
  boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
};

export default TruthOrDarePage;
