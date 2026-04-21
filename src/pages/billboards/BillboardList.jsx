import BillboardCard from "../../components/BillboardCard";

function BillboardList() {

  const billboards = [
    {
      id:1,
      title:"City Center Billboard",
      location:"Addis Ababa",
      price:500,
      image:"https://via.placeholder.com/200"
    },
    {
      id:2,
      title:"Highway Billboard",
      location:"Bole",
      price:800,
      image:"https://via.placeholder.com/200"
    }
  ];

  return (
    <div>

      <h1>Available Billboards</h1>

      <div style={{display:"flex",gap:"20px"}}>

        {billboards.map((billboard) => (
          <BillboardCard key={billboard.id} {...billboard} />
        ))}

      </div>

    </div>
  );
}

export default BillboardList;