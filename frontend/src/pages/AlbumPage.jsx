// src/pages/AlbumPage.jsx
import { useState, useEffect } from 'react';
import api from '../api/axios';

function AlbumPage() {
    const [memories, setMemories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchMemories = async () => {
            try {
                const response = await api.get('/memories');
                setMemories(response.data);
            } catch (error) {
                console.error('Gagal mengambil memories:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchMemories();
    }, []);

    if (isLoading) {
        return <div style={{ textAlign: 'center', marginTop: '2rem', color: '#f4f1de' }}>Mengambil album kenangan...</div>;
    }

    return (
        <div style={{ fontFamily: 'Poppins, sans-serif', backgroundColor: '#242424', color: '#f4f1de', minHeight: '100vh', padding: '2rem' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '3rem' }}>Album Kenangan</h1>
            
            {memories.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#81b29a' }}>Belum ada kenangan yang tersimpan. Yuk, main dan buat kenangan baru!</p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {memories.map((memory) => (
                        <div key={memory.id} style={memoryCardStyle}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <span style={gameTypeStyle}>{memory.game_type}</span>
                                <span style={levelStyle}>{memory.level}</span>
                            </div>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>{memory.content}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

const memoryCardStyle = {
    backgroundColor: '#3d405b',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
};

const gameTypeStyle = {
    backgroundColor: '#e07a5f',
    color: '#f4f1de',
    padding: '0.3rem 0.8rem',
    borderRadius: '15px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
};

const levelStyle = {
    backgroundColor: '#81b29a',
    color: '#242424',
    padding: '0.3rem 0.8rem',
    borderRadius: '15px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    textTransform: 'capitalize',
};

export default AlbumPage;