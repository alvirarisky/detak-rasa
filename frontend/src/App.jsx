// src/App.jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import TruthOrDarePage from "./pages/TruthOrDarePage";
import TelepatiPage from "./pages/TelepatiPage";
import AlbumPage from "./pages/AlbumPage";
import "./App.css";
import TruthOrDarePlayPage from "./pages/TruthOrDarePlayPage";
import TelepatiPlayPage from "./pages/TelepatiPlayPage";
import WouldYouRatherPage from "./pages/WouldYouRatherPage";
import WouldYouRatherPlayPage from "./pages/WouldYouRatherPlayPage";
import TruthOrDareSetupPage from "./pages/TruthOrDareSetupPage";
import TelepatiSetupPage from "./pages/TelepatiSetupPage";
import WouldYouRatherSetupPage from "./pages/WouldYouRatherSetupPage";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "1rem", background: "#3d405b", color: "#f4f1de" }}>
        <Link to="/login" style={{ margin: "0 1rem" }}>
          Login
        </Link>
        <Link to="/register" style={{ margin: "0 1rem" }}>
          Register
        </Link>
        <Link to="/dashboard" style={{ margin: "0 1rem" }}>
          Dashboard
        </Link>
      </nav>

      <main style={{ padding: "2rem" }}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/game/truth-or-dare" element={<TruthOrDarePage />} />
          <Route
            path="/game/truth-or-dare/play"
            element={<TruthOrDarePlayPage />}
          />
          <Route
            path="/game/truth-or-dare/setup"
            element={<TruthOrDareSetupPage />}
          />
          <Route path="/game/telepati" element={<TelepatiPage />} />
          <Route path="/game/telepati/setup" element={<TelepatiSetupPage />} />
          <Route path="/game/telepati/play" element={<TelepatiPlayPage />} />
          <Route path="/album" element={<AlbumPage />} />
          <Route
            path="/game/would-you-rather"
            element={<WouldYouRatherPage />}
          />
          <Route
            path="/game/would-you-rather/setup"
            element={<WouldYouRatherSetupPage />}
          />
          <Route
            path="/game/would-you-rather/play"
            element={<WouldYouRatherPlayPage />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
