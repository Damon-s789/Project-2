import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiShoppingCart, FiHeart, FiHexagon } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  const totalCartItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar glass">
      <div className="container nav-container">
        <Link to="/" className="brand">
          <FiHexagon size={28} className="brand-icon" />
          <span>VantageStore</span>
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Explore</Link></li>
        </ul>
        <div className="nav-actions">
          <Link to="/wishlist" className="action-icon">
            <FiHeart size={22} />
            {wishlistItems.length > 0 && <span className="badge-count indicator-count">{wishlistItems.length}</span>}
          </Link>
          <Link to="/cart" className="action-icon">
            <FiShoppingCart size={22} />
            {totalCartItems > 0 && <span className="badge-count indicator-count">{totalCartItems}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
