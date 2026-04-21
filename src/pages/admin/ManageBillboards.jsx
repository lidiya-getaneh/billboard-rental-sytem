export default function ManageBillboards() {
  const pending = [
    { id: 1, title: "Megenagna LED", location: "Megenagna, AA", user: "john_poster@gmail.com", price: 1500 },
    { id: 2, title: "Bole Medhanialem Static", location: "Bole, AA", user: "agency_x@outlook.com", price: 2100 },
    { id: 3, title: "Piassa Screen", location: "Piassa, AA", user: "abebastudios@yahoo.com", price: 800 }
  ];

  return (
    <div className="fade-in">
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>Pending Approvals</h2>
      
      <div className="glass" style={{ borderRadius: "var(--radius-lg)", border: "1px solid var(--border)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "rgba(0,0,0,0.02)", borderBottom: "1px solid var(--border)" }}>
              <th style={{ padding: "16px 24px", fontSize: "0.95rem", color: "var(--text-muted)" }}>Title</th>
              <th style={{ padding: "16px 24px", fontSize: "0.95rem", color: "var(--text-muted)" }}>Location</th>
              <th style={{ padding: "16px 24px", fontSize: "0.95rem", color: "var(--text-muted)" }}>Poster</th>
              <th style={{ padding: "16px 24px", fontSize: "0.95rem", color: "var(--text-muted)" }}>Price</th>
              <th style={{ padding: "16px 24px", textAlign: "right", fontSize: "0.95rem", color: "var(--text-muted)" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((item) => (
              <tr key={item.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td style={{ padding: "16px 24px", fontWeight: "500" }}>{item.title}</td>
                <td style={{ padding: "16px 24px" }}>{item.location}</td>
                <td style={{ padding: "16px 24px", color: "var(--secondary)" }}>{item.user}</td>
                <td style={{ padding: "16px 24px" }}>${item.price} / mo</td>
                <td style={{ padding: "16px 24px", textAlign: "right" }}>
                  <button className="btn btn-primary" style={{ marginRight: "10px", padding: "6px 14px", background: "#10b981", borderColor: "#10b981", marginBottom: "4px" }}>Approve</button>
                  <button className="btn" style={{ padding: "6px 14px", background: "#ef4444", color: "#fff", borderColor: "#ef4444" }}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}