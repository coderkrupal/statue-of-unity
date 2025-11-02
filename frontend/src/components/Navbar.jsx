import { Link } from "react-router-dom";
import "./Navbar.css"; // Add this line

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-container">
        <div className="nav-logo">Statue of Unity</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/booking">Ticket Booking</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </div>
    </nav>
  );
}
