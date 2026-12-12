import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => (
  <>
    <div className="top-bar">
      <div className="container-fluid top-bar-content">
        <span className="new-badge">NEW</span>
        <span>Free shipping on orders above ₹499 | Easy 7-day returns</span>
      </div>
    </div>

    <nav className="navbar navbar-expand-lg shopkart-navbar">
      <div className="container-fluid shopkart-nav-inner">
        <a className="shopkart-brand" href="/">
          <img src="/logo.png" width="32" height="32" alt="" />
          <span>Shop<span className="shopkart-accent">Kart</span></span>
        </a>

        <div className="dropdown category-dropdown">
          <button
            className="category-btn dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            All Categories
          </button>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Electronics</a></li>
            <li><a className="dropdown-item" href="#">Fashion</a></li>
            <li><a className="dropdown-item" href="#">Home &amp; Kitchen</a></li>
            <li><a className="dropdown-item" href="#">Beauty &amp; Personal Care</a></li>
            <li><a className="dropdown-item" href="#">Sports &amp; Fitness</a></li>
            <li><a className="dropdown-item" href="#">Books &amp; Stationery</a></li>
          </ul>
        </div>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#shopkartNavbar"
          aria-controls="shopkartNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="shopkartNavbar">
          <ul className="navbar-nav shopkart-links">
            <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/products">Products</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/deals">Deals</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/about">About Us</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/cart">Cart</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/login">Login</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/register">Register</NavLink></li>
          </ul>


        </div>
      </div>
    </nav>
  </>
);

export default Navbar;
