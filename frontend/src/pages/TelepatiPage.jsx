// src/pages/TelepatiPage.jsx
import { Link } from "react-router-dom";

function TelepatiPage() {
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
      <h1 style={{ marginBottom: "1rem" }}>Telepati Pasangan</h1>
      <p style={{ fontSize: "1.2rem", color: "#81b29a", marginBottom: "3rem" }}>
        Seberapa sejalan pikiran kalian? Uji kekompakan dengan menebak kata yang
        sama!
      </p>
      <p style={{ marginBottom: "3rem" }}>
        Pemain A akan mengetik kata, lalu Pemain B akan mencoba menebak kata
        yang sama.
      </p>
      <Link
        to="/game/telepati/setup"
        style={{
          ...buttonStyle,
          display: "inline-block",
          padding: "1rem 3rem",
          fontSize: "1.2rem",
        }}
      >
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

export default TelepatiPage;
