// src/pages/DashboardPage.jsx (Versi Benar)
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function DashboardPage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userData = localStorage.getItem("authUser");

    if (!token || !userData) {
      navigate("/login");
    } else {
      try {
        const parsedUser = JSON.parse(userData);
        if (parsedUser && typeof parsedUser === "object" && parsedUser.name) {
          setUser(parsedUser);
        } else {
          navigate("/login");
        }
      } catch (e) {
        navigate("/login");
      }
    }
  }, [navigate]);

  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "2rem", color: "#f4f1de" }}>
        Loading...
      </div>
    );
  }

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        backgroundColor: "#242424",
        color: "#f4f1de",
        minHeight: "100vh",
        padding: "2rem",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "auto", textAlign: "center" }}>
        <h1 style={{ color: "#f4f1de", marginBottom: "0.5rem" }}>
          Dashboard Detak Rasa
        </h1>
        <p
          style={{ color: "#e07a5f", fontSize: "1.2rem", marginBottom: "3rem" }}
        >
          Halo, <strong>{user.name}</strong>! 👋
        </p>

        {/* -- MENU UTAMA -- */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.5rem",
          }}
        >
          <Link to="/game/truth-or-dare" style={cardStyle}>
            <h3>Truth or Dare</h3>
            <p>Pilih level dan mulai permainan kejujuran dan tantangan.</p>
          </Link>

          <Link to="/game/telepati" style={cardStyle}>
            <h3>Telepati Pasangan</h3>
            <p>Uji kekompakan kalian dengan menebak kata yang sama.</p>
          </Link>

          <Link to="/album" style={cardStyle}>
            <h3>Album Kenangan</h3>
            <p>Lihat kembali momen-momen berharga yang sudah kalian simpan.</p>
          </Link>
          <Link to="/game/would-you-rather" style={cardStyle}>
            <h3>Would You Rather?</h3>
            <p>Pilihan sulit yang akan menguji kesamaan pemikiran kalian.</p>
          </Link>
        </div>

        {/* -- TOMBOL LOGOUT -- */}
        <button
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
          style={{
            marginTop: "3rem",
            padding: "0.75rem 2rem",
            backgroundColor: "#e07a5f",
            color: "#f4f1de",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

// --- VARIABEL STYLING ---
const cardStyle = {
  backgroundColor: "#3d405b",
  padding: "2rem",
  borderRadius: "8px",
  textDecoration: "none",
  color: "#f4f1de",
  transition: "transform 0.2s ease-in-out, background-color 0.2s ease-in-out",
  cursor: "pointer",
  border: "2px solid transparent",
};

export default DashboardPage;
