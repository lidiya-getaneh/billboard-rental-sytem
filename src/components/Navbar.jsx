import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <nav className="glass" style={{
      position: 'sticky', top: 0, zIndex: 100,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '1rem 2rem', borderBottom: '1px solid var(--border)'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          width: '32px', height: '32px', borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold'
        }}>B</div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', letterSpacing: '-0.5px' }}>BillboardHub</h2>
      </Link>
      
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/" style={{ fontWeight: 500, color: 'var(--text-main)', transition: 'color 0.2s' }}>Home</Link>
        <Link to="/billboards" style={{ fontWeight: 500, color: 'var(--text-main)', transition: 'color 0.2s' }}>Explore</Link>
        
        <div style={{ display: 'flex', gap: '1rem', marginLeft: '1rem', alignItems: 'center' }}>
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)} 
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.25rem', padding: '0.2rem' }}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <Link to="/login" className="btn" style={{ background: 'transparent', border: '1px solid var(--border)' }}>Log In</Link>
          <Link to="/register" className="btn btn-primary">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;