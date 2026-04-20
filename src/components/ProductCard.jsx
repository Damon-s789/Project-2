import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, wishlistItems } = useWishlist();

  const isWishlisted = wishlistItems.some(item => item.id === product.id);

  return (
    <motion.div 
      className="product-card"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <div className="product-image-container">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
        </Link>
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
        >
          <FiHeart className={isWishlisted ? 'fill-current' : ''} />
        </button>
      </div>
      <div className="product-details">
        <div className="product-category">{product.category}</div>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-title">{product.title}</h3>
        </Link>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <div className="product-rating">
            ⭐ {product.rating?.rate} <span className="rating-count">({product.rating?.count})</span>
          </div>
        </div>
        <button 
          className="btn btn-primary w-full add-to-cart-btn"
          onClick={() => addToCart(product)}
        >
          <FiShoppingCart /> Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
