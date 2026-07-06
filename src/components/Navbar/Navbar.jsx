import { Link } from "react-router-dom";
import "./Navbar.css";
import { FaShoppingCart } from "react-icons/fa";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="logo">ShopCart</div>

      <div className="nav-links">
        <Link to="#">Home</Link>
      </div>

      <div className="cart">
        <Link to="/Card">
          <FaShoppingCart />

          {/* 👇 Badge */}
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
