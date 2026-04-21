import { useState } from "react";

export default function ChatBox({ onSend }) {
  const [target, setTarget] = useState("all");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSend({ target, message });
    setMessage(""); // Reset
  };

  return (
    <div className="glass" style={{ padding: "24px", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "0.9rem" }}>Broadcast Target</label>
          <select 
            value={target} 
            onChange={(e) => setTarget(e.target.value)}
            style={{ width: "100%", padding: "12px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", outline: "none", background: "var(--bg-color)", color: "var(--text-main)" }}
          >
            <option value="all">All Users (Clients & Owners)</option>
            <option value="owners">All Owners (Posters)</option>
            <option value="clients">All Clients</option>
          </select>
        </div>

        <div>
           <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "0.9rem" }}>Message Content</label>
           <textarea 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your notification here..."
            rows="5"
            style={{ width: "100%", padding: "12px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", outline: "none", resize: "vertical", background: "var(--bg-color)", color: "var(--text-main)" }}
           />
        </div>

        <button type="submit" className="btn btn-primary" style={{ padding: "12px", fontSize: "1rem" }}>
          Send Notification
        </button>
      </form>
    </div>
  );
}
