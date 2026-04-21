import { useState } from "react";

export default function ManageUsers() {
  const [users, setUsers] = useState([
    { id: 1, email: "admin1@ewenet.net", role: "Admin", status: "Active" },
    { id: 2, email: "admin2@ewenet.net", role: "Admin", status: "Active" },
    { id: 3, email: "admin3@ewenet.net", role: "Admin", status: "Active" },
    { id: 4, email: "agency_x@outlook.com", role: "Owner", status: "Active" },
    { id: 5, email: "abebastudios@yahoo.com", role: "Owner", status: "Active" },
    { id: 6, email: "client_abc@gmail.com", role: "Client", status: "Banned" },
  ]);

  const handleBanToggle = (id) => {
    setUsers(users.map(u => {
      if (u.id === id && u.role !== "Admin") {
        return { ...u, status: u.status === "Active" ? "Banned" : "Active" };
      }
      return u;
    }));
  };

  return (
    <div className="fade-in">
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>Manage System Users</h2>
      
      <div className="glass" style={{ borderRadius: "var(--radius-lg)", border: "1px solid var(--border)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "rgba(0,0,0,0.02)", borderBottom: "1px solid var(--border)" }}>
              <th style={{ padding: "16px 24px", fontSize: "0.95rem", color: "var(--text-muted)" }}>Email</th>
              <th style={{ padding: "16px 24px", fontSize: "0.95rem", color: "var(--text-muted)" }}>Role</th>
              <th style={{ padding: "16px 24px", fontSize: "0.95rem", color: "var(--text-muted)" }}>Status</th>
              <th style={{ padding: "16px 24px", textAlign: "right", fontSize: "0.95rem", color: "var(--text-muted)" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td style={{ padding: "16px 24px", fontWeight: "500" }}>{user.email}</td>
                <td style={{ padding: "16px 24px" }}>
                  <span style={{
                    padding: "4px 10px", borderRadius: "100px", fontSize: "0.85rem", fontWeight: "600",
                    background: user.role === "Admin" ? "rgba(79, 70, 229, 0.1)" : "rgba(100, 116, 139, 0.1)",
                    color: user.role === "Admin" ? "var(--primary)" : "var(--text-main)"
                  }}>
                    {user.role}
                  </span>
                </td>
                <td style={{ padding: "16px 24px" }}>
                  <span style={{
                    padding: "4px 10px", borderRadius: "100px", fontSize: "0.85rem", fontWeight: "600",
                    background: user.status === "Active" ? "#dcfce7" : "#fee2e2",
                    color: user.status === "Active" ? "#166534" : "#991b1b"
                  }}>
                    {user.status}
                  </span>
                </td>
                <td style={{ padding: "16px 24px", textAlign: "right" }}>
                  {user.role !== "Admin" && (
                    <button 
                      onClick={() => handleBanToggle(user.id)}
                      className="btn" 
                      style={{ 
                        padding: "6px 14px", 
                        background: user.status === "Active" ? "#ef4444" : "#10b981", 
                        color: "#fff" 
                      }}
                    >
                      {user.status === "Active" ? "Ban User" : "Unban"}
                    </button>
                  )}
                  {user.role === "Admin" && (
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem", fontStyle: "italic" }}>Protected</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
