// src/components/Header.jsx
import { Link } from "react-router-dom";
import "./header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">

        {/* Logo */}
        <h2 className="logo">
          <Link to="/">My Shop</Link>
        </h2>

        {/* Navigation */}
        <nav className="nav-links">
          <Link to="/admin/login">Admin Login</Link>
        </nav>

      </div>
    </header>
  );
}
