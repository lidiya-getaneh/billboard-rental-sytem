import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="fade-in" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', 
      justifyContent: 'center', textAlign: "center", padding: "80px 20px",
      minHeight: 'calc(100vh - 160px)'
    }}>
      
      <div style={{
        display: 'inline-block',
        padding: '6px 16px', borderRadius: 'var(--radius-full)',
        background: 'var(--accent-bg)', color: 'var(--primary)',
        fontWeight: 600, fontSize: '0.85rem', marginBottom: '24px'
      }}>
        ✨ The #1 Platform for Outdoor Advertising
      </div>

      <h1 style={{ 
        maxWidth: '800px', fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
        lineHeight: 1.1, marginBottom: '24px', letterSpacing: '-1px'
      }}>
        Find the <span style={{ color: "var(--primary)" }}>Perfect Space</span> for Your Next Big Campaign
      </h1>

      <p style={{
        fontSize: '1.1rem', color: 'var(--text-muted)', 
        maxWidth: '600px', marginBottom: '40px', lineHeight: 1.6
      }}>
        Connect with premium billboard owners globally. Browse high-traffic locations, check availability, and book your advertising space in minutes.
      </p>
      
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Link to="/billboards" className="btn btn-primary" style={{ padding: '0.9rem 2rem', fontSize: '1.05rem', borderRadius: 'var(--radius-full)' }}>
          Explore Billboards
        </Link>
        <Link to="/register" className="btn" style={{ 
          padding: '0.9rem 2rem', fontSize: '1.05rem', 
          borderRadius: 'var(--radius-full)', background: 'var(--surface)',
          border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)'
        }}>
          List Your Billboard
        </Link>
      </div>

    </div>
  );
}