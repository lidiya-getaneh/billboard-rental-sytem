import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 200px)', padding: '20px' }}>
      <div className="glass" style={{
        width: '100%', maxWidth: '440px', padding: '40px',
        borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column'
      }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.8rem', letterSpacing: '-0.5px' }}>Create an Account</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '30px' }}>Join the ultimate billboard marketplace.</p>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px' }}>Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              style={{
                width: '100%', padding: '12px 14px', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', outline: 'none', background: 'var(--bg-color)', fontSize: '1rem'
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px' }}>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              style={{
                width: '100%', padding: '12px 14px', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', outline: 'none', background: 'var(--bg-color)', fontSize: '1rem'
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px' }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              style={{
                width: '100%', padding: '12px 14px', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', outline: 'none', background: 'var(--bg-color)', fontSize: '1rem'
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px' }}>I want to...</label>
            <select style={{
                width: '100%', padding: '12px 14px', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', outline: 'none', background: 'var(--bg-color)', fontSize: '1rem'
            }}>
              <option value="client">Book Billboards (Client)</option>
              <option value="poster">List Billboards (Owner)</option>
            </select>
          </div>

          <button type="button" className="btn btn-primary" style={{ marginTop: '10px', padding: '12px', fontSize: '1rem', borderRadius: 'var(--radius-md)' }}>
            Complete Registration
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Log in</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;