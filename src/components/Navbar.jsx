import { Link } from "react-router-dom";
import { FaHome, FaGamepad, FaUserAlt } from "react-icons/fa";
import "../main.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">🎈 Learn & Play</h2>
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/servicios">Services</Link>
        <Link to="/sobre-nosotros">About us</Link>
        <Link to="/contacto">Contact</Link>
        <Link to="/games">Games</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
}

export default Navbar;
