import { useState } from "react";

function AddBillboard() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Billboard:", { title, location, price });
  };

  return (
    <div className="fade-in glass" style={{
      maxWidth: "600px", padding: "30px", borderRadius: "var(--radius-lg)", 
      border: "1px solid var(--border)", background: "var(--surface)"
    }}>
      <h2 style={{ marginBottom: "20px", fontSize: "1.5rem" }}>Post a New Billboard</h2>
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "0.9rem" }}>Billboard Title</label>
          <input type="text" placeholder="e.g. Churchill Road Spectacular" onChange={(e) => setTitle(e.target.value)} style={{
            width: "100%", padding: "12px", outline: "none", border: "1px solid var(--border)", 
            borderRadius: "var(--radius-md)", fontSize: "1rem"
          }} required />
        </div>

        <div>
           <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "0.9rem" }}>Location</label>
           <input type="text" placeholder="e.g. Piassa, Addis Ababa" onChange={(e) => setLocation(e.target.value)} style={{
            width: "100%", padding: "12px", outline: "none", border: "1px solid var(--border)", 
            borderRadius: "var(--radius-md)", fontSize: "1rem"
          }} required />
        </div>

        <div>
           <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "0.9rem" }}>Price per Month ($)</label>
           <input type="number" placeholder="1500" onChange={(e) => setPrice(e.target.value)} style={{
            width: "100%", padding: "12px", outline: "none", border: "1px solid var(--border)", 
            borderRadius: "var(--radius-md)", fontSize: "1rem"
          }} required />
        </div>

        <div>
           <label style={{ display: "block", marginBottom: "8px", fontWeight: "500", fontSize: "0.9rem" }}>Upload Image</label>
           <input type="file" style={{
              width: "100%", padding: "10px", outline: "none", border: "1px dashed var(--border)", 
              borderRadius: "var(--radius-md)", background: "var(--bg-color)"
           }} />
        </div>
        
        <button type="submit" className="btn btn-primary" style={{ marginTop: "10px", padding: "12px", fontSize: "1.05rem" }}>
          Submit Listing
        </button>
      </form>
    </div>
  );
}

export default AddBillboard;