import { useWishlist } from '../hooks/useWishlist';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';

const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  return (
    <motion.div 
      className="container page-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <h1 className="title main-title" style={{ marginBottom: '2rem' }}>My Wishlist</h1>
      
      {wishlistItems.length === 0 ? (
        <div className="empty-state" style={{ textAlign: 'center', padding: '4rem 0' }}>
          <FiHeart size={64} color="var(--border-color)" style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ marginBottom: '1rem' }}>Your wishlist is empty</h2>
          <p className="subtitle" style={{ marginBottom: '2rem' }}>Explore products and add them to your wishlist to save them for later.</p>
          <Link to="/products" className="btn btn-primary">Browse Products</Link>
        </div>
      ) : (
        <ProductGrid>
          {wishlistItems.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </ProductGrid>
      )}
    </motion.div>
  );
};

export default Wishlist;
