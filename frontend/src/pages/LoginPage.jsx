// src/pages/LoginPage.jsx (VERSI BENAR & PERBAIKAN)
import { useState } from "react";
import api from "../api/axios"; // Ini untuk request API (login, user)
import axios from "axios"; // <-- TAMBAHKAN INI, untuk request CSRF
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // 1. Dapatkan CSRF cookie dari URL yang BENAR (tanpa /api)
      await axios.get('http://127.0.0.1:8000/sanctum/csrf-cookie', { withCredentials: true });

      // 2. Kirim request login
      const response = await api.post("/login", {
        email,
        password,
      });

      // 3. Ambil data user dari response login (lebih efisien)
      const { user, token } = response.data;

      // 4. Simpan token dan data user ke localStorage
      localStorage.setItem("authToken", token);
      localStorage.setItem("authUser", JSON.stringify(user));
      
      // 5. Arahkan ke dashboard
      navigate("/dashboard");

    } catch (err) {
      console.error("ERROR SAAT LOGIN:", err);
      if (err.response && err.response.status === 422) {
        setError("Email atau password yang Anda masukkan salah.");
      } else {
        setError("Terjadi kesalahan pada server. Coba lagi.");
      }
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "1rem" }}>
      <h1>Masuk ke Akun</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: "1rem" }}>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: "100%", padding: "0.5rem" }} />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: "100%", padding: "0.5rem" }}/>
        </div>
        <button type="submit" style={{ width: "100%", padding: "0.75rem", background: "#e07a5f", color: "white", border: "none", cursor: "pointer" }}>
          Login
        </button>
      </form>
      <p style={{ marginTop: "1rem" }}>
        Belum punya akun? <Link to="/register">Daftar di sini</Link>
      </p>
    </div>
  );
}

export default LoginPage;