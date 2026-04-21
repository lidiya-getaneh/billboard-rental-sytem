export default function AdminDashboard() {
  return (
    <div className="fade-in">
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>System Overview</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "24px" }}>
        
        <div className="glass" style={{ padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
          <h3 style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: "10px" }}>Total Users</h3>
          <p style={{ fontSize: "2.5rem", fontWeight: "700" }}>2,148</p>
        </div>
        
        <div className="glass" style={{ padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
          <h3 style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: "10px" }}>Active Billboards</h3>
          <p style={{ fontSize: "2.5rem", fontWeight: "700" }}>324</p>
        </div>

        <div className="glass" style={{ padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
          <h3 style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: "10px" }}>Pending Approvals</h3>
          <p style={{ fontSize: "2.5rem", fontWeight: "700", color: "#eab308" }}>15</p>
        </div>

        <div className="glass" style={{ padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
          <h3 style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: "10px" }}>Monthly Revenue</h3>
          <p style={{ fontSize: "2.5rem", fontWeight: "700", color: "#10b981" }}>$14,250</p>
        </div>

      </div>
    </div>
  );
}