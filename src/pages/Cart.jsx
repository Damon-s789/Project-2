import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart } from 'react-icons/fi';
import './Cart.css';

const Cart = () => {
  const { cartItems, cartTotal } = useCart();
  
  const taxRate = 0.08;
  const tax = cartTotal * taxRate;
  const grandTotal = cartTotal + tax;

  return (
    <motion.div 
      className="container page-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <h1 className="title main-title" style={{ marginBottom: '2rem' }}>Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="empty-state">
          <FiShoppingCart size={64} color="var(--border-color)" style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ marginBottom: '1rem' }}>Your cart is empty</h2>
          <p className="subtitle" style={{ marginBottom: '2rem' }}>Looks like you haven't added any products yet.</p>
          <Link to="/products" className="btn btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-section">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          
          <div className="cart-summary glass">
            <h3 className="summary-title">Order Summary</h3>
            
            <div className="summary-row">
              <span className="summary-label">Subtotal</span>
              <span className="summary-value">${cartTotal.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span className="summary-label">Estimated Tax (8%)</span>
              <span className="summary-value">${tax.toFixed(2)}</span>
            </div>
            
            <div className="summary-divider"></div>
            
            <div className="summary-row total-row">
              <span className="summary-label">Total</span>
              <span className="summary-value">${grandTotal.toFixed(2)}</span>
            </div>
            
            <Link to="/checkout" className="btn btn-primary checkout-btn">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Cart;
