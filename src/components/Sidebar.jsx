import { NavLink } from "react-router-dom";
import { FaChartPie, FaPlusCircle, FaBoxOpen, FaUsers, FaEdit } from "react-icons/fa";

function Sidebar() {
  const links = [
    { to: "/dashboard", label: "Dashboard", icon: <FaChartPie /> },
    { to: "/add-product", label: "Add Product", icon: <FaPlusCircle /> },
    { to: "/products", label: "Products", icon: <FaBoxOpen /> },
    { to: "/users", label: "Users", icon: <FaUsers /> },
    { to: "/manage-products", label: "Manage Products", icon: <FaEdit /> },
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">Smart Admin</h2>

      <nav className="nav-links">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            <span className="nav-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;