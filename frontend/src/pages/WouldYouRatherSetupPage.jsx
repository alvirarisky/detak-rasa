// src/pages/WouldYouRatherSetupPage.jsx
import { Link, useNavigate } from 'react-router-dom';

function WouldYouRatherSetupPage() {
    // Di versi mendatang, kita bisa menambahkan input nama di sini.
    // Untuk sekarang, kita asumsikan namanya diambil dari user yang login.
    const navigate = useNavigate();

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Pilih Mode Permainan</h1>
            <div style={styles.grid}>
                <Link to="/game/would-you-rather/play?mode=kekompakan" style={styles.card}>
                    <h2>Uji Kekompakan</h2>
                    <p>Pilih jawabanmu masing-masing dan lihat apakah kalian sehati!</p>
                </Link>
                <Link to="/game/would-you-rather/play?mode=kenal" style={styles.card}>
                    <h2>Seberapa Kenal?</h2>
                    <p>Satu orang memilih, yang lain mencoba menebak pilihannya. Uji pengetahuanmu tentang pasangan!</p>
                </Link>
            </div>
        </div>
    );
}

const styles = {
    container: { fontFamily: 'Poppins, sans-serif', backgroundColor: '#242424', color: '#f4f1de', minHeight: '100vh', padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
    title: { marginBottom: '3rem' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '800px', width: '100%', margin: 'auto' },
    card: { backgroundColor: '#3d405b', padding: '2rem', borderRadius: '12px', textDecoration: 'none', color: '#f4f1de', transition: 'transform 0.2s', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
};

export default WouldYouRatherSetupPage;