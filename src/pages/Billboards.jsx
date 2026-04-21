import { useState, useMemo } from "react";
import BillboardCard from "../components/BillboardCard";
import FilterPanel from "../components/FilterPanel";
import SearchBar from "../components/SearchBar";

const MOcK_BILLBOARDS = [
  { id: 1, title: "Bole Road Jumbo", location: "Bole, Addis Ababa, Ethiopia", price: 1500, image: "/billboards/media__1776245272955.jpg" },
  { id: 2, title: "Gotera Interchange Digital", location: "Gotera, Addis Ababa, Ethiopia", price: 2500, image: "/billboards/media__1776245273011.jpg" },
  { id: 3, title: "Piassa Corner Board", location: "Piassa, Addis Ababa, Ethiopia", price: 1200, image: "/billboards/media__1776245273067.jpg" },
  { id: 4, title: "Meskel Square Mega Screen", location: "Meskel Square, Addis Ababa, Ethiopia", price: 3000, image: "/billboards/media__1776245273108.jpg" },
  { id: 5, title: "CMC Road Dual Board", location: "CMC, Addis Ababa, Ethiopia", price: 1800, image: "/billboards/media__1776245273126.jpg" },
  { id: 6, title: "Megenagna Commuter Stop", location: "Megenagna, Addis Ababa, Ethiopia", price: 1000, image: "/billboards/media__1776246979542.jpg" },
  { id: 7, title: "Stadium Area Board", location: "Stadium, Addis Ababa, Ethiopia", price: 2200, image: "/billboards/media__1776246979603.jpg" },
  { id: 8, title: "Bole Medhanialem Digital", location: "Bole, Addis Ababa, Ethiopia", price: 3500, image: "/billboards/media__1776246979621.jpg" }
];

export default function Billboards() {
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState({ minPrice: 0, maxPrice: Infinity });

  const filteredBillboards = useMemo(() => {
    return MOcK_BILLBOARDS.filter(bb => {
      const matchesSearch = bb.title.toLowerCase().includes(searchQuery.toLowerCase()) || bb.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = bb.price >= priceFilter.minPrice && bb.price <= priceFilter.maxPrice;
      return matchesSearch && matchesPrice;
    });
  }, [searchQuery, priceFilter]);

  return (
    <div className="fade-in" style={{ padding: "0 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "30px", borderBottom: "1px solid var(--border)", paddingBottom: "20px" }}>
        
        <div>
          <h1 style={{ fontSize: "2.5rem", margin: "0 0 10px 0" }}>Explore Billboards</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "1.1rem" }}>Find and book perfect ad spaces globally.</p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <SearchBar onSearch={setSearchQuery} />
        </div>
      </div>

      <div style={{ display: "flex", gap: "30px" }}>
        <div style={{ width: "280px", flexShrink: 0 }}>
          <FilterPanel onFilterChange={setPriceFilter} />
        </div>

        <div style={{ flex: 1 }}>
          {filteredBillboards.length === 0 ? (
             <div style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)", fontSize: "1.2rem" }}>
               No billboards found matching your criteria.
             </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "24px"
            }}>
              {filteredBillboards.map((bb) => (
                <BillboardCard 
                  key={bb.id}
                  title={bb.title}
                  location={bb.location}
                  price={bb.price}
                  image={bb.image}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
