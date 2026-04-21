import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const userRole = localStorage.getItem("userRole") || "client";

  const allLinks = [
    { to: "/billboards", label: "Explore", icon: "🔍", roles: ["admin", "owner", "client"] },
    { to: "/poster/my-billboards", label: "My Billboards", icon: "🏢", roles: ["owner"] },
    { to: "/poster/add-billboard", label: "Add Billboard", icon: "➕", roles: ["owner"] },
    { to: "/poster/booking-requests", label: "Booking Requests", icon: "📅", roles: ["owner"] },
    { to: "/admin/dashboard", label: "Admin Dashboard", icon: "⚙️", roles: ["admin"] },
    { to: "/admin/manage-billboards", label: "Review Queue", icon: "✅", roles: ["admin"] },
    { to: "/admin/manage-users", label: "Manage Users", icon: "👥", roles: ["admin"] },
    { to: "/admin/reports", label: "System Reports", icon: "📊", roles: ["admin"] },
    { to: "/admin/notify", label: "Broadcasts", icon: "📢", roles: ["admin"] },
  ];

  const links = allLinks.filter(link => link.roles.includes(userRole));

  return (
    <aside style={{
      width: "260px",
      background: "var(--surface)",
      borderRight: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      padding: "1.5rem"
    }}>
      <h3 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-muted)", marginBottom: "1rem" }}>
        Dashboard
      </h3>

      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <li key={link.to}>
              <Link to={link.to} style={{
                display: "flex", alignItems: "center", gap: "12px",
                padding: "10px 12px", borderRadius: "var(--radius-md)",
                background: isActive ? "var(--primary)" : "transparent",
                color: isActive ? "white" : "var(--text-main)",
                fontWeight: isActive ? "600" : "500",
                transition: "all 0.2s ease"
              }}>
                <span style={{ fontSize: "1.2rem", filter: isActive ? "brightness(0) invert(1)" : "" }}>{link.icon}</span>
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export default Sidebar;