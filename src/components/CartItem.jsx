import { useCart } from '../hooks/useCart';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <Link to={`/products/${item.id}`}>
          <img src={item.image} alt={item.title} />
        </Link>
      </div>
      <div className="cart-item-details">
        <Link to={`/products/${item.id}`}>
          <h4 className="cart-item-title">{item.title}</h4>
        </Link>
        <div className="cart-item-price">${item.price.toFixed(2)}</div>
        
        <div className="cart-item-actions">
          <div className="quantity-controls">
            <button 
              className="qty-btn"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
            >
              <FiMinus />
            </button>
            <span className="qty-value">{item.quantity}</span>
            <button 
              className="qty-btn"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <FiPlus />
            </button>
          </div>
          
          <button 
            className="remove-btn"
            onClick={() => removeFromCart(item.id)}
          >
            <FiTrash2 /> Remove
          </button>
        </div>
      </div>
      <div className="cart-item-total">
        ${(item.price * item.quantity).toFixed(2)}
      </div>
    </div>
  );
};

export default CartItem;
