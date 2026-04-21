import { useState } from "react";

function BookingRequests() {
  const [requests, setRequests] = useState([
    { id: 101, client: "ABC Corp", billboard: "Bole Road Billboard", dates: "Jun 1 - Aug 31", status: "Pending" },
    { id: 102, client: "Global Tech", billboard: "Highway Digital Board", dates: "Jul 10 - Jul 25", status: "Approved" },
    { id: 103, client: "Local Retail Market", billboard: "Bole Road Billboard", dates: "Sep 1 - Nov 1", status: "Rejected" },
  ]);

  const handleStatusChange = (id, newStatus) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    ));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "Pending": return { bg: "#fef3c7", color: "#d97706" }; // Yellow/Amber
      case "Approved": return { bg: "#dcfce7", color: "#166534" }; // Green
      case "Rejected": return { bg: "#fee2e2", color: "#991b1b" }; // Red
      default: return { bg: "#f3f4f6", color: "#374151" };
    }
  };

  return (
    <div className="fade-in">
      <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Incoming Booking Requests</h2>
      
      <div className="glass" style={{
        background: "var(--surface)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--border)",
        overflow: "hidden"
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-color)" }}>
              <th style={{ padding: "16px", fontWeight: "600", fontSize: "0.95rem" }}>Client Name</th>
              <th style={{ padding: "16px", fontWeight: "600", fontSize: "0.95rem" }}>Billboard Name</th>
              <th style={{ padding: "16px", fontWeight: "600", fontSize: "0.95rem" }}>Requested Dates</th>
              <th style={{ padding: "16px", fontWeight: "600", fontSize: "0.95rem" }}>Status</th>
              <th style={{ padding: "16px", fontWeight: "600", fontSize: "0.95rem", textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map(req => (
              <tr key={req.id} style={{ borderBottom: "1px solid var(--border)", transition: "background 0.2s ease" }}>
                <td style={{ padding: "16px", fontSize: "0.95rem" }}>{req.client}</td>
                <td style={{ padding: "16px", fontSize: "0.95rem", fontWeight: "500" }}>{req.billboard}</td>
                <td style={{ padding: "16px", fontSize: "0.95rem", color: "var(--text-muted)" }}>{req.dates}</td>
                <td style={{ padding: "16px" }}>
                  <span style={{
                    padding: "4px 10px",
                    borderRadius: "100px",
                    fontSize: "0.85rem",
                    fontWeight: "600",
                    background: getStatusColor(req.status).bg,
                    color: getStatusColor(req.status).color
                  }}>
                    {req.status}
                  </span>
                </td>
                <td style={{ padding: "16px", textAlign: "right" }}>
                  {req.status === "Pending" && (
                    <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                      <button onClick={() => handleStatusChange(req.id, "Approved")} style={{
                        padding: "6px 12px", borderRadius: "100px", border: "1px solid #16a34a", background: "transparent", color: "#16a34a", cursor: "pointer", fontWeight: "500", fontSize: "0.85rem", transition: "all 0.2s"
                      }} className="hover-fill-green">
                        Approve
                      </button>
                      <button onClick={() => handleStatusChange(req.id, "Rejected")} style={{
                         padding: "6px 12px", borderRadius: "100px", border: "1px solid #dc2626", background: "transparent", color: "#dc2626", cursor: "pointer", fontWeight: "500", fontSize: "0.85rem", transition: "all 0.2s"
                      }} className="hover-fill-red">
                        Reject
                      </button>
                    </div>
                  )}
                  {req.status !== "Pending" && (
                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                      Resolved
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .hover-fill-green:hover { background: #dcfce7 !important; }
        .hover-fill-red:hover { background: #fee2e2 !important; }
      `}</style>
    </div>
  );
}

export default BookingRequests;
