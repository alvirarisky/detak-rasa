// src/pages/TruthOrDarePlayPage.jsx
import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./TruthOrDarePlayPage.css";

function TruthOrDarePlayPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const minigameBarRef = useRef(null);

  const [level, setLevel] = useState(null);
  const [players, setPlayers] = useState(null);
  const [currentPlayer, setCurrentPlayer] = useState("p1");

  const [gameState, setGameState] = useState("minigame");
  const [turnResult, setTurnResult] = useState(null);
  const [isGameRunning, setIsGameRunning] = useState(false);
  
  const [cards, setCards] = useState([]);
  const [revealedCardIndex, setRevealedCardIndex] = useState(null);
  
  const [error, setError] = useState("");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const levelParam = searchParams.get("level");
    const p1Param = searchParams.get("p1");
    const p2Param = searchParams.get("p2");

    if (!levelParam || !p1Param || !p2Param) {
      navigate("/dashboard");
      return;
    }
    setLevel(levelParam);
    setPlayers({ p1: p1Param, p2: p2Param });
    setIsReady(true);
  }, [searchParams, navigate]);

  const handleStartStop = () => {
    if (!isGameRunning) {
      setIsGameRunning(true);
    } else {
      setIsGameRunning(false);
      const bar = minigameBarRef.current;
      const container = bar.parentElement;
      const barPosition = bar.getBoundingClientRect().left;
      const containerMidpoint = container.getBoundingClientRect().left + container.offsetWidth / 2;
      const result = barPosition < containerMidpoint ? "truth" : "dare";
      
      setTurnResult(result);
      setGameState("result");

      setTimeout(() => {
        fetchCardsForChoice(result);
        setGameState("choosing");
      }, 2000);
    }
  };

  const fetchCardsForChoice = async (type) => {
    setError("");
    try {
      const requests = [
        api.get("/truth-or-dare", { params: { level, type } }),
        api.get("/truth-or-dare", { params: { level, type } }),
        api.get("/truth-or-dare", { params: { level, type } }),
      ];
      const responses = await Promise.all(requests);
      setCards(responses.map((res) => res.data));
    } catch (err) {
      setError("Gagal mengambil kartu. Coba lagi.");
      console.error(err);
    }
  };

  const handleCardSelect = (index) => {
    if (revealedCardIndex === null) {
      setRevealedCardIndex(index);
      setTimeout(() => {
        setGameState("revealed");
      }, 600);
    }
  };

  const handleNextTurn = () => {
    setCurrentPlayer(currentPlayer === "p1" ? "p2" : "p1");
    setGameState("minigame");
    setCards([]);
    setRevealedCardIndex(null);
  };
  
  const handleSaveMoment = async () => {
    if (revealedCardIndex === null) return;
    const selectedCard = cards[revealedCardIndex];
    const momentData = {
      game_type: "Truth or Dare",
      level: level,
      content: `[${selectedCard.type.toUpperCase()}] ${selectedCard.text}`,
    };
    try {
      await api.post("/memories", momentData);
      alert("Momen berhasil disimpan ke Album Kenangan!");
    } catch (error) {
      alert("Gagal menyimpan momen. Coba lagi.");
    }
  };

  if (!isReady) {
    return (
      <div className="tod-container"><h2>Mempersiapkan permainan...</h2></div>
    );
  }

  return (
    <div className="tod-container">
      {gameState === "minigame" && (
        <div className="minigame-area">
          <h2 className="tod-title">
            Giliran <strong>{players[currentPlayer]}</strong>! Tekan STOP di waktu yang tepat!
          </h2>
          <div className="minigame-container">
            <div className="minigame-zone truth">TRUTH</div>
            <div className="minigame-zone dare">DARE</div>
            <div ref={minigameBarRef} className={`minigame-bar ${isGameRunning ? 'running' : ''}`}></div>
          </div>
          <button className="action-button" onClick={handleStartStop}>
            {isGameRunning ? "STOP" : "MULAI"}
          </button>
        </div>
      )}

      {gameState === "result" && (
        <div className="result-splash-screen">
          <h1 className={`result-splash-text ${turnResult}`}>{turnResult?.toUpperCase()}</h1>
        </div>
      )}

      {(gameState === "choosing" || gameState === "revealed") && cards.length > 0 && (
        <div className="card-choice-area">
          <h2 className="tod-title" style={{ opacity: gameState === 'choosing' ? 1 : 0, transition: 'opacity 0.5s' }}>
            Pilih salah satu kartu.
          </h2>
          <div className="card-choice-grid">
            {cards.map((card, index) => {
              const isRevealed = revealedCardIndex === index;
              const isFaded = revealedCardIndex !== null && !isRevealed;

              return (
                <div
                  key={index}
                  className={`card-container ${isRevealed ? 'revealed' : ''} ${isFaded ? 'faded-out' : ''}`}
                  onClick={() => handleCardSelect(index)}
                >
                  <div className="card-inner">
                    <div className="card-face card-face-back">?</div>
                    <div className="card-face card-face-front">
                      <h3>{card.type}</h3>
                      <p>{card.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {gameState === "revealed" && (
            <div className="result-buttons" style={{animation: 'fadeInOut 2s ease-in-out'}}>
              <button className="result-button" style={{backgroundColor: "#81b29a"}} onClick={handleSaveMoment}>
                Simpan Momen
              </button>
              <button className="result-button" style={{backgroundColor: "#e07a5f"}} onClick={handleNextTurn}>
                Giliran Berikutnya
              </button>
            </div>
          )}
        </div>
      )}

      {error && <p style={{color: "red", marginTop: "1rem"}}>{error}</p>}
    </div>
  );
}

export default TruthOrDarePlayPage;