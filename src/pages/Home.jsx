import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import './Home.css';

const Home = () => {
  const { products, loading, error } = useProducts();

  const featuredProducts = products.slice(0, 4);
  const trendingProducts = products.slice(4, 7);

  return (
    <motion.div 
      className="page-enter page-enter-active"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="hero-section glass">
        <div className="container hero-content">
          <h1 className="title hero-title">Discover Premium Products at Unbeatable Prices.</h1>
          <p className="subtitle hero-subtitle">
            Explore our curated collection of electronics, clothing, and accessories designed to elevate your lifestyle.
          </p>
          <Link to="/products" className="btn btn-primary hero-btn">
            Shop Now
          </Link>
        </div>
      </div>

      <div className="container section">
        <h2 className="title section-title">Featured Products</h2>
        {loading ? (
          <div className="loading-state"><div className="spinner"></div></div>
        ) : error ? (
          <div className="error-state">{error}</div>
        ) : (
          <ProductGrid>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductGrid>
        )}
      </div>

      <div className="container section mb-large">
        <h2 className="title section-title">Trending Now</h2>
        {loading ? (
           <div className="loading-state"><div className="spinner"></div></div>
        ) : error ? (
           <div className="error-state">{error}</div>
        ) : (
          <ProductGrid>
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductGrid>
        )}
      </div>
    </motion.div>
  );
};

export default Home;
