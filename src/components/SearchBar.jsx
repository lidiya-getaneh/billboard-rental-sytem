export default function SearchBar({ onSearch }) {
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <div style={{ position: "relative", minWidth: "300px" }}>
        <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>🔍</span>
        <input 
          type="text" 
          placeholder="Search by city, zipcode, or keyword..." 
          onChange={(e) => onSearch(e.target.value)}
          style={{
            width: "100%", padding: "10px 16px 10px 42px",
            border: "1px solid var(--border)", borderRadius: "var(--radius-full)",
            fontSize: "0.95rem", outline: "none", boxShadow: "var(--shadow-sm)"
          }} 
        />
      </div>
      <button className="btn btn-primary" style={{ borderRadius: "var(--radius-full)", padding: "0.6rem 1.5rem" }}>
        Search
      </button>
    </div>
  );
}