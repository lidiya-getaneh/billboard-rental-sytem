import { useState } from "react";

export default function FilterPanel({ onFilterChange }) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleApply = () => {
    onFilterChange({
      minPrice: minPrice ? Number(minPrice) : 0,
      maxPrice: maxPrice ? Number(maxPrice) : Infinity,
    });
  };

  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: "24px",
      boxShadow: "var(--shadow-sm)"
    }}>
      <h3 style={{ marginBottom: "20px", fontSize: "1.1rem", borderBottom: "1px solid var(--border)", paddingBottom: "10px" }}>Filters</h3>

      <div style={{ marginBottom: "20px" }}>
        <h4 style={{ fontSize: "0.95rem", color: "var(--text-muted)", marginBottom: "12px" }}>Price Range</h4>
        <div style={{ display: "flex", gap: "10px" }}>
          <input type="number" placeholder="Min $" onChange={(e) => setMinPrice(e.target.value)} style={{ width: "100%", padding: "8px 12px", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", outline: "none" }} />
          <input type="number" placeholder="Max $" onChange={(e) => setMaxPrice(e.target.value)} style={{ width: "100%", padding: "8px 12px", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", outline: "none" }} />
        </div>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h4 style={{ fontSize: "0.95rem", color: "var(--text-muted)", marginBottom: "12px" }}>Billboard Type</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.95rem" }}><input type="checkbox" defaultChecked /> Digital</label>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.95rem" }}><input type="checkbox" defaultChecked /> Static</label>
          <label style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.95rem" }}><input type="checkbox" defaultChecked /> 3D Board</label>
        </div>
      </div>

      <button className="btn btn-primary" onClick={handleApply} style={{ width: "100%" }}>Apply Filters</button>
    </div>
  );
}