import { Link } from "react-router-dom";

function Header({ cartCount }) {
  return (
    <div className="navbar">
      <h2>My E-Shop</h2>
      <Link to="/cart" className="cart-btn">
        Cart ({cartCount})
      </Link>
    </div>
  );
}

export default Header;