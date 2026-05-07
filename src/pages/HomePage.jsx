import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{
      width: '100%',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      backgroundColor: '#1a1a1a', 
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("/assets/ioannina1.webp")', 
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'white',
      fontFamily: 'sans-serif'
    }}>
      
      <p style={{ 
        fontSize: '1.2rem', 
        maxWidth: '600px', 
        marginBottom: '30px',
        fontStyle: 'italic',
        opacity: 0.9
      }}>
        Εξερευνήστε την ιστορία της πόλης των Ιωαννίνων μέσα από ένα ταξίδι στο χρόνο. 
        Ανακαλύψτε πώς ήταν η πόλη τότε και πώς είναι σήμερα.
      </p>

      <button 
        onClick={() => navigate('/map')} 
        style={{
          padding: '15px 40px',
          fontSize: '1.1rem',
          backgroundColor: '#5d4037', 
          color: 'white',
          border: 'none',
          borderRadius: '30px',
          cursor: 'pointer',
          fontWeight: 'bold',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 15px rgba(93, 64, 55, 0.4)'
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
      >
        ΞΕΚΙΝΗΣΤΕ ΤΗΝ ΠΕΡΙΗΓΗΣΗ →
      </button>
    </div>
  );
}

export default HomePage;