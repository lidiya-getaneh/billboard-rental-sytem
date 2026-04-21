import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("client");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("userRole", role);
    
    if (role === "admin") {
      navigate("/admin/dashboard");
    } else if (role === "owner") {
      navigate("/poster/my-billboards");
    } else {
      navigate("/billboards");
    }
  };

  return (
    <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 200px)', padding: '20px' }}>
      <div className="glass" style={{
        width: '100%', maxWidth: '420px', padding: '40px',
        borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column'
      }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.8rem', letterSpacing: '-0.5px' }}>Welcome Back</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '30px' }}>Log in to access your dashboard.</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px' }}>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%', padding: '12px 14px', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', outline: 'none', background: 'var(--bg-color)',
                fontSize: '1rem'
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px' }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%', padding: '12px 14px', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', outline: 'none', background: 'var(--bg-color)',
                fontSize: '1rem'
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '8px' }}>Log In As...</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: '100%', padding: '12px 14px', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', outline: 'none', background: 'var(--bg-color)',
                fontSize: '1rem', color: 'var(--text-main)'
              }}
            >
              <option value="client">Client</option>
              <option value="owner">Billboard Owner</option>
              <option value="admin">System Admin</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '10px', padding: '12px', fontSize: '1rem', borderRadius: 'var(--radius-md)' }}>
            Log In
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign up</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;