import { Link } from "react-router-dom";

function BillboardCard({ id, title, location, price, image = "https://via.placeholder.com/400x250?text=Billboard", isEditable }) {
  return (
    <div className="billboard-card fade-in" style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      boxShadow: "var(--shadow-md)",
      transition: "transform 0.2sease, box-shadow 0.2s ease",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      height: "100%"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.boxShadow = "var(--shadow-lg)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "var(--shadow-md)";
    }}>

      <div style={{ position: "relative", width: "100%", height: "200px", background: "#eee" }}>
        <img
          src={image}
          alt={title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{
          position: "absolute", top: "12px", right: "12px",
          background: "var(--surface-glass)", backdropFilter: "blur(4px)",
          padding: "4px 12px", borderRadius: "var(--radius-full)",
          fontSize: "0.85rem", fontWeight: "600", color: "var(--primary)"
        }}>
          Featured
        </div>
      </div>

      <div style={{ padding: "20px", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 style={{ margin: "0 0 8px 0", fontSize: "1.2rem", fontWeight: "700" }}>{title}</h3>
        
        <div style={{ display: "flex", alignItems: "center", color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "16px" }}>
          <span style={{ marginRight: "6px" }}>📍</span> {location}
        </div>

        <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <span style={{ fontSize: "1.25rem", fontWeight: "800", color: "var(--text-main)" }}>${price}</span>
            <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginLeft: "4px" }}>/ month</span>
          </div>
          {isEditable ? (
            <Link to={`/poster/edit-billboard/${id}`} className="btn" style={{ padding: "0.5rem 1rem", borderRadius: "100px", fontSize: "0.9rem", border: "1px solid var(--primary)", color: "var(--primary)", background: "transparent", cursor: "pointer", textDecoration: "none" }}>
              Edit
            </Link>
          ) : (
            <button className="btn btn-primary" style={{ padding: "0.5rem 1rem", borderRadius: "100px", fontSize: "0.9rem" }}>
              Book Now
            </button>
          )}        </div>
      </div>

    </div>
  );
}

export default BillboardCard;