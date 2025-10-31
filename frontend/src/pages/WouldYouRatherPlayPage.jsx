// src/pages/WouldYouRatherPlayPage.jsx (Versi "Skenario & Konsekuensi" - LENGKAP)
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axios';

function WouldYouRatherPlayPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const gameMode = searchParams.get('mode');

    // State Alur Permainan
    const [gameState, setGameState] = useState('loading'); // loading, playing, justifying, result
    const [questionData, setQuestionData] = useState(null);
    const [turn, setTurn] = useState(1); // Giliran pemain
    
    // State Data Pemain
    const [players, setPlayers] = useState({ p1: 'Pemain 1', p2: 'Pemain 2' });
    const [choices, setChoices] = useState({ p1: null, p2: null });
    const [justifications, setJustifications] = useState({ p1: '', p2: '' });

    const fetchQuestion = async () => {
        setGameState('loading');
        try {
            const response = await api.get('/would-you-rather', {
                params: { _timestamp: new Date().getTime() }
            });
            setQuestionData(response.data);
            setGameState('playing');
        } catch (error) {
            console.error('Gagal mengambil pertanyaan:', error);
            alert('Gagal memulai game. Coba lagi.');
            navigate('/game/would-you-rather');
        }
    };

    useEffect(() => {
        if (!gameMode) {
            navigate('/game/would-you-rather');
            return;
        }
        const loggedInUser = localStorage.getItem('authUser');
        if (loggedInUser) {
            const user = JSON.parse(loggedInUser);
            setPlayers({ p1: user.name, p2: 'Pasanganmu' });
        }
        fetchQuestion();
    }, [gameMode, navigate]);

    const handleChoice = (choice) => {
        setChoices(prev => ({ ...prev, [`p${turn}`]: choice }));
        setGameState('justifying');
    };

    const handleJustification = (e) => {
        e.preventDefault();
        if (turn === 1) {
            setTurn(2);
            setGameState('playing');
        } else {
            setGameState('result');
        }
    };
    
    const resetRound = () => {
        setChoices({ p1: null, p2: null });
        setJustifications({ p1: '', p2: '' });
        setTurn(1);
        fetchQuestion();
    };

    if (gameState === 'loading' || !questionData) {
        return <div style={styles.centerStatus}>Mempersiapkan skenario...</div>;
    }

    const { question, consequence } = questionData;
    const [choiceA, choiceB] = question.split(' atau ');
    const currentPlayer = turn === 1 ? players.p1 : players.p2;
    let instructionText = `Giliran ${currentPlayer}: Apa pilihanmu?`;

    // Render Fase Justifikasi
    if (gameState === 'justifying') {
        return (
            <div style={styles.container}>
                <form onSubmit={handleJustification} style={{textAlign: 'center', width: '100%', maxWidth: '500px'}}>
                    <p style={{color: '#81b29a'}}>Pilihanmu: <strong>{choices[`p${turn}`] === 'A' ? choiceA : choiceB}</strong></p>
                    <h2 style={{color: '#e07a5f'}}>Sekarang, kenapa kamu memilih itu?</h2>
                    <textarea
                        value={justifications[`p${turn}`]}
                        onChange={(e) => setJustifications(prev => ({...prev, [`p${turn}`]: e.target.value}))}
                        placeholder="Tulis alasan singkatmu di sini..."
                        required
                        style={styles.textarea}
                    />
                    <button type="submit" style={styles.button}>Kunci Alasan</button>
                </form>
            </div>
        );
    }

    // Render Fase Hasil
    if (gameState === 'result') {
        const isMatch = choices.p1 === choices.p2;
        let resultTitle = isMatch ? 'SEHATI! 🎉' : 'BEDA PIKIRAN! 😅';

        return (
            <div style={styles.container}>
                <div style={{ textAlign: 'center', width: '100%', maxWidth: '700px' }}>
                    <h2 style={{ color: isMatch ? '#81b29a' : '#e07a5f' }}>{resultTitle}</h2>
                    <div style={styles.justificationGrid}>
                        <div style={styles.justificationBox}>
                            <h3>Pilihan {players.p1}: <strong>{choices.p1 === 'A' ? choiceA : choiceB}</strong></h3>
                            <p>"{justifications.p1}"</p>
                        </div>
                        <div style={styles.justificationBox}>
                            <h3>Pilihan {players.p2}: <strong>{choices.p2 === 'A' ? choiceA : choiceB}</strong></h3>
                            <p>"{justifications.p2}"</p>
                        </div>
                    </div>
                    <div style={styles.consequenceBox}>
                        <h3>KONSEKUENSI:</h3>
                        <p>{consequence}</p>
                    </div>
                    <button onClick={resetRound} style={{...styles.button, marginTop: '2rem'}}>Skenario Berikutnya</button>
                </div>
            </div>
        );
    }

    // Render Fase Bermain (Pilihan Awal)
    return (
        <div style={styles.container}>
            <div style={{ textAlign: 'center', width: '100%' }}>
                <p style={{ color: '#81b29a' }}>{instructionText}</p>
                <h2 style={{fontSize: '2rem', margin: '2rem 0'}}>{question}</h2>
                <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
                    <button onClick={() => handleChoice('A')} style={styles.choiceButton}>{choiceA}</button>
                    <button onClick={() => handleChoice('B')} style={styles.choiceButton}>{choiceB}</button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: { fontFamily: 'Poppins, sans-serif', backgroundColor: '#242424', color: '#f4f1de', minHeight: '100vh', padding: '2rem', display: 'flex', justifyContent: 'center', alignItems: 'center' },
    centerStatus: { color: '#f4f1de', fontSize: '1.2rem' },
    choiceButton: { padding: '1.5rem', fontSize: '1.2rem', backgroundColor: '#3d405b', border: '2px solid #f4f1de', borderRadius: '10px', cursor: 'pointer', flex: 1, maxWidth: '400px', transition: 'transform 0.2s' },
    button: { padding: '1rem 2rem', fontSize: '1rem', backgroundColor: '#e07a5f', color: '#f4f1de', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    textarea: { width: '100%', minHeight: '100px', padding: '1rem', margin: '1rem 0', backgroundColor: '#3d405b', border: '1px solid #f4f1de', color: '#f4f1de', borderRadius: '5px', fontSize: '1rem' },
    justificationGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', margin: '2rem 0', textAlign: 'left' },
    justificationBox: { backgroundColor: 'rgba(244, 241, 222, 0.05)', padding: '1.5rem', borderRadius: '8px' },
    consequenceBox: { border: '2px dashed #e07a5f', padding: '1.5rem', borderRadius: '8px', marginTop: '2rem' }
};

export default WouldYouRatherPlayPage;