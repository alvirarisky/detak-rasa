// src/pages/TelepatiPlayPage.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import './TelepatiPlayPage.css';

const TOTAL_ROUNDS = 5;

function TelepatiPlayPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // State data pemain
    const [players, setPlayers] = useState(null);

    // State alur permainan
    const [gameState, setGameState] = useState('loading'); // loading, playing, round_result, game_over
    const [round, setRound] = useState(1);
    const [score, setScore] = useState(0);
    const [triggerWord, setTriggerWord] = useState('');
    
    // State jawaban pemain
    const [p1Input, setP1Input] = useState('');
    const [p2Input, setP2Input] = useState('');
    const [p1Locked, setP1Locked] = useState(false);
    const [p2Locked, setP2Locked] = useState(false);
    const [lastRoundResult, setLastRoundResult] = useState(null);

    // Mengambil nama pemain dari URL
    useEffect(() => {
        const p1 = searchParams.get('p1');
        const p2 = searchParams.get('p2');
        if (!p1 || !p2) {
            navigate('/dashboard');
            return;
        }
        setPlayers({ p1, p2 });
    }, [searchParams, navigate]);
    
    // Mengambil kata pemicu baru setiap ronde
    useEffect(() => {
        if (gameState === 'playing' || gameState === 'loading') {
            api.get('/telepati/trigger-word')
                .then(response => {
                    setTriggerWord(response.data.trigger_word);
                    setGameState('playing');
                })
                .catch(error => console.error(error));
        }
    }, [round, gameState]);

    // Cek jika kedua pemain sudah mengunci jawaban
    useEffect(() => {
        if (p1Locked && p2Locked) {
            const isMatch = p1Input.trim().toLowerCase() === p2Input.trim().toLowerCase();
            if (isMatch) {
                setScore(score + 1);
            }
            setLastRoundResult({ p1: p1Input, p2: p2Input, match: isMatch });
            setGameState('round_result');
        }
    }, [p1Locked, p2Locked]);

    const handleNextRound = () => {
        if (round < TOTAL_ROUNDS) {
            setRound(round + 1);
            setP1Input('');
            setP2Input('');
            setP1Locked(false);
            setP2Locked(false);
            setGameState('playing');
        } else {
            setGameState('game_over');
        }
    };
    
    const handlePlayAgain = () => {
        setRound(1);
        setScore(0);
        handleNextRound();
    };

    if (!players) return <div className="telepati-container">Mempersiapkan...</div>;

    if (gameState === 'game_over') {
        return (
            <div className="telepati-container telepati-result-screen">
                <h2 style={{ color: '#e07a5f' }}>Permainan Selesai!</h2>
                <p>Kalian mencapai <strong>{score}</strong> telepati dari {TOTAL_ROUNDS} ronde!</p>
                <button onClick={handlePlayAgain} style={{padding: '1rem 2rem', marginTop: '2rem', cursor: 'pointer'}}>Main Lagi</button>
            </div>
        );
    }
    
    if (gameState === 'round_result') {
        return (
            <div className="telepati-container telepati-result-screen">
                <h2 style={{ color: lastRoundResult.match ? '#81b29a' : '#e07a5f' }}>
                    {lastRoundResult.match ? 'TELEPATI!' : 'Belum Telepati...'}
                </h2>
                <p>{players.p1} mengetik: <strong>{lastRoundResult.p1}</strong></p>
                <p>{players.p2} mengetik: <strong>{lastRoundResult.p2}</strong></p>
                <button onClick={handleNextRound} style={{padding: '1rem 2rem', marginTop: '2rem', cursor: 'pointer'}}>
                    {round < TOTAL_ROUNDS ? 'Ronde Selanjutnya' : 'Lihat Hasil Akhir'}
                </button>
            </div>
        );
    }

    return (
        <div className="telepati-container">
            <div className="telepati-header">
                <p>Ronde {round}/{TOTAL_ROUNDS} | Telepati: {score}</p>
                <h2>Kata Pemicu: <strong>{triggerWord}</strong></h2>
            </div>
            <div className="telepati-game-area">
                <div className="player-zone">
                    <h3>{players.p1}</h3>
                    <input type="password" value={p1Input} onChange={(e) => setP1Input(e.target.value)} disabled={p1Locked} placeholder="Ketik jawabanmu..." />
                    <button onClick={() => setP1Locked(true)} disabled={p1Locked || !p1Input}>
                        {p1Locked ? 'Terkunci' : 'Kunci Jawaban'}
                    </button>
                </div>
                <div className="player-zone">
                    <h3>{players.p2}</h3>
                    <input type="password" value={p2Input} onChange={(e) => setP2Input(e.target.value)} disabled={p2Locked} placeholder="Ketik jawabanmu..." />
                    <button onClick={() => setP2Locked(true)} disabled={p2Locked || !p2Input}>
                        {p2Locked ? 'Terkunci' : 'Kunci Jawaban'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TelepatiPlayPage;