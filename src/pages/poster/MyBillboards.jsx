import BillboardCard from "../../components/BillboardCard";

function MyBillboards() {
  const billboards = [
    {
      id: 1,
      title: "Bole Road Billboard",
      location: "Bole, Addis Ababa",
      price: 700,
      image: "/billboards/media__1776246979603.jpg"
    },
    {
      id: 2,
      title: "Highway Digital Board",
      location: "Adama Expressway",
      price: 500,
      image: "/billboards/media__1776247001410.jpg"
    }
  ];

  return (
    <div className="fade-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <h2 style={{ fontSize: "2rem" }}>My Billboards</h2>
        <button className="btn btn-primary">Edit Listings</button>
      </div>

      <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "24px"
      }}>
        {billboards.map((b) => (
          <BillboardCard key={b.id} {...b} isEditable={true} />
        ))}
      </div>
    </div>
  );
}

export default MyBillboards;