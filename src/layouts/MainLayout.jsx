import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/sidebar";
import "../index.css";

export default function MainLayout() {
  return (
    <div className="layout-container">
      <Navbar />
      <div className="main-body" style={{ display: "flex", flex: 1 }}>
        <Sidebar className="sidebar" />
        <main className="main-content" style={{ flex: 1, padding: "20px" }}>
          <Outlet />
        </main>
      </div>
      <footer className="footer" style={{ padding: "20px", textAlign: "center", borderTop: "1px solid #333", color: "#888", marginTop: "auto" }}>
        © {new Date().getFullYear()} Billboard Rental System. All rights reserved.
      </footer>
    </div>
  );
}