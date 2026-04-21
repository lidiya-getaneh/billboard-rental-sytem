import { useState } from "react";
import ChatBox from "../../components/ChatBox";

export default function NotifyUsers() {
  const [history, setHistory] = useState([]);

  const handleSendNotification = (notification) => {
    const newEntry = {
      id: Date.now(),
      target: notification.target,
      message: notification.message,
      timestamp: new Date().toLocaleString()
    };
    setHistory([newEntry, ...history]);
  };

  return (
    <div className="fade-in">
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>Broadcast Notifications</h2>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        
        {/* Left Side: Compose */}
        <div>
          <h3 style={{ marginBottom: "16px", fontSize: "1.2rem" }}>Compose Message</h3>
          <ChatBox onSend={handleSendNotification} />
        </div>

        {/* Right Side: History */}
        <div>
          <h3 style={{ marginBottom: "16px", fontSize: "1.2rem" }}>Sent History</h3>
          <div className="glass" style={{ padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)", minHeight: "400px", maxHeight: "600px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "16px" }}>
            {history.length === 0 ? (
              <p style={{ color: "var(--text-muted)", textAlign: "center", fontStyle: "italic", marginTop: "40px" }}>No notifications sent yet.</p>
            ) : (
              history.map((item) => (
                <div key={item.id} style={{ padding: "16px", background: "var(--bg-color)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", borderBottom: "1px solid var(--border)", paddingBottom: "8px" }}>
                    <span style={{ fontWeight: "600", color: "var(--primary)" }}>
                      Target: {item.target === 'all' ? 'All Users' : item.target === 'owners' ? 'All Owners' : 'All Clients'}
                    </span>
                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{item.timestamp}</span>
                  </div>
                  <p style={{ color: "var(--text-main)", whiteSpace: "pre-wrap", fontSize: "0.95rem" }}>{item.message}</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
