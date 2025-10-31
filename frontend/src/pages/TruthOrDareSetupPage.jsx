// src/pages/TruthOrDareSetupPage.jsx
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function TruthOrDareSetupPage() {
  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const level = searchParams.get("level");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (player1 && player2) {
      // Kirim nama pemain dan level ke halaman game utama
      navigate(
        `/game/truth-or-dare/play?level=${level}&p1=${player1}&p2=${player2}`
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h1 style={styles.title}>Siapa yang Bermain?</h1>
        <p style={styles.subtitle}>Masukkan nama kalian untuk memulai</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={player1}
            onChange={(e) => setPlayer1(e.target.value)}
            placeholder="Nama Pemain 1"
            required
            style={styles.input}
          />
          <input
            type="text"
            value={player2}
            onChange={(e) => setPlayer2(e.target.value)}
            placeholder="Nama Pemain 2"
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Mulai Bermain
          </button>
        </form>
      </div>
    </div>
  );
}

// Styling (biar tidak perlu file CSS terpisah)
const styles = {
  container: {
    fontFamily: "Poppins, sans-serif",
    backgroundColor: "#242424",
    color: "#f4f1de",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
  },
  formBox: {
    backgroundColor: "#3d405b",
    padding: "3rem",
    borderRadius: "15px",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  title: {
    color: "#f4f1de",
    marginBottom: "0.5rem",
  },
  subtitle: {
    color: "#e07a5f",
    marginBottom: "2rem",
  },
  input: {
    width: "100%",
    padding: "1rem",
    marginBottom: "1rem",
    borderRadius: "8px",
    border: "2px solid #242424",
    backgroundColor: "#f4f1de",
    color: "#3d405b",
    fontSize: "1rem",
  },
  button: {
    width: "100%",
    padding: "1rem",
    fontSize: "1.1rem",
    backgroundColor: "#81b29a",
    color: "#242424",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default TruthOrDareSetupPage;