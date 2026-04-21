export default function Reports() {
  return (
    <div className="fade-in">
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>System Reports & Analytics</h2>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px", marginBottom: "30px" }}>
        <div className="glass" style={{ padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
          <h3 style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: "10px" }}>Total Owner Payouts</h3>
          <p style={{ fontSize: "2.5rem", fontWeight: "700", color: "var(--text-main)" }}>$24,500</p>
        </div>
        
        <div className="glass" style={{ padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
          <h3 style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: "10px" }}>Platform Commission (15%)</h3>
          <p style={{ fontSize: "2.5rem", fontWeight: "700", color: "#10b981" }}>$3,675</p>
        </div>
        
        <div className="glass" style={{ padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
          <h3 style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: "10px" }}>Failed Transactions</h3>
          <p style={{ fontSize: "2.5rem", fontWeight: "700", color: "#ef4444" }}>2</p>
        </div>
      </div>

      <div className="glass" style={{ padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
        <h3 style={{ marginBottom: "20px" }}>Revenue Growth (Mock Chart)</h3>
        <div style={{ height: "300px", background: "var(--bg-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "flex-end", padding: "20px", gap: "10px", justifyContent: "space-between" }}>
          {/* Mock Bar Chart */}
          <div style={{ width: "10%", background: "var(--primary)", height: "40%", borderRadius: "4px 4px 0 0" }}></div>
          <div style={{ width: "10%", background: "var(--primary)", height: "55%", borderRadius: "4px 4px 0 0" }}></div>
          <div style={{ width: "10%", background: "var(--primary)", height: "45%", borderRadius: "4px 4px 0 0" }}></div>
          <div style={{ width: "10%", background: "var(--primary)", height: "70%", borderRadius: "4px 4px 0 0" }}></div>
          <div style={{ width: "10%", background: "var(--primary)", height: "85%", borderRadius: "4px 4px 0 0" }}></div>
          <div style={{ width: "10%", background: "var(--primary)", height: "95%", borderRadius: "4px 4px 0 0" }}></div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
        </div>
      </div>
    </div>
  );
}
