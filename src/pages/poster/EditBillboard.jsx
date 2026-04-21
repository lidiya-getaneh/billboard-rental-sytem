import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditBillboard() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    // Dummy edit fetch
    if (id === "1") {
      setTitle("Bole Road Billboard");
      setLocation("Bole, Addis Ababa");
      setPrice("700");
    } else if (id === "2") {
      setTitle("Highway Digital Board");
      setLocation("Adama Expressway");
      setPrice("500");
    } else {
      setTitle("Existing Billboard Name");
      setLocation("Sample Location");
      setPrice("1000");
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Billboard:", { id, title, location, price });
    navigate("/poster/my-billboards");
  };

  return (
    <div className="fade-in glass" style={{
      maxWidth: "600px", padding: "30px", borderRadius: "var(--radius-lg)", 
      border: "1px solid var(--border)", background: "var(--surface)"
    }}>
      <h2 style={{ marginBottom: "20px", fontSize: "1.5rem" }}>Edit Billboard</h2>
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "0.9rem" }}>Billboard Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} style={{
            width: "100%", padding: "12px", outline: "none", border: "1px solid var(--border)", 
            borderRadius: "var(--radius-md)", fontSize: "1rem"
          }} required />
        </div>

        <div>
           <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "0.9rem" }}>Location</label>
           <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} style={{
            width: "100%", padding: "12px", outline: "none", border: "1px solid var(--border)", 
            borderRadius: "var(--radius-md)", fontSize: "1rem"
          }} required />
        </div>

        <div>
           <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "0.9rem" }}>Price per Month ($)</label>
           <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} style={{
            width: "100%", padding: "12px", outline: "none", border: "1px solid var(--border)", 
            borderRadius: "var(--radius-md)", fontSize: "1rem"
          }} required />
        </div>

        <div>
           <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "0.9rem" }}>Replace Image (Optional)</label>
           <input type="file" style={{
              width: "100%", padding: "10px", outline: "none", border: "1px dashed var(--border)", 
              borderRadius: "var(--radius-md)", background: "var(--bg-color)"
           }} />
        </div>
        
        <div style={{ display: "flex", gap: "12px", marginTop: "10px" }}>
          <button type="submit" className="btn btn-primary" style={{ padding: "12px", fontSize: "1.05rem", flex: 1 }}>
            Save Changes
          </button>
          <button type="button" onClick={() => navigate("/poster/my-billboards")} className="btn" style={{ padding: "12px", fontSize: "1.05rem", flex: 1, border: "1px solid var(--border)", background: "transparent", color: "var(--text-main)" }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditBillboard;
