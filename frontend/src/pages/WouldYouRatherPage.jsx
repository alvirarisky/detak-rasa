// src/pages/WouldYouRatherPage.jsx
import { Link } from "react-router-dom";

function WouldYouRatherPage() {
  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundColor: "#242424",
        color: "#f4f1de",
        minHeight: "100vh",
        padding: "2rem",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <h1 style={{ marginBottom: "1rem" }}>Would You Rather?</h1>
      <p style={{ fontSize: "1.2rem", color: "#81b29a", marginBottom: "3rem" }}>
        Pilihan sulit, tawa, dan mungkin sedikit debat panas. Siap?
      </p>
      <p style={{ marginBottom: "3rem" }}>
        Pemain A memilih, lalu Pemain B menebak pilihan A.
      </p>
      <Link to="/game/would-you-rather/setup" style={buttonStyle}>
        Mulai Bermain
      </Link>
    </div>
  );
}

const buttonStyle = {
  backgroundColor: "#e07a5f",
  color: "#f4f1de",
  textDecoration: "none",
  padding: "0.75rem 1.5rem",
  borderRadius: "5px",
  cursor: "pointer",
  transition: "background-color 0.2s ease-in-out",
};

export default WouldYouRatherPage;
