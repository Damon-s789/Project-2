import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiShoppingCart, FiHeart, FiArrowLeft } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { motion } from 'framer-motion';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { addToCart } = useCart();
  const { toggleWishlist, wishlistItems } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch product details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="page-container loading-state"><div className="spinner"></div></div>;
  if (error) return <div className="page-container error-state">{error}</div>;
  if (!product) return <div className="page-container empty-state">Product not found.</div>;

  const isWishlisted = wishlistItems.some(item => item.id === product.id);
  
  // Mocking gallery for FakeStore API since it provides only 1 image
  const galleryImages = [product.image, product.image, product.image];

  return (
    <motion.div 
      className="container page-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <Link to="/products" className="back-link">
        <FiArrowLeft /> Back to Products
      </Link>
      
      <div className="product-details-layout">
        <div className="product-gallery">
          <Swiper
            pagination={{ clickable: true }}
            navigation={true}
            modules={[Pagination, Navigation]}
            className="mySwiper glass"
          >
            {galleryImages.map((img, idx) => (
              <SwiperSlide key={idx}>
                <div className="slide-content">
                  <img src={img} alt={`${product.title} view ${idx + 1}`} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        
        <div className="product-info-column">
          <div className="product-category-badge">{product.category}</div>
          <h1 className="title detail-title">{product.title}</h1>
          <div className="detail-rating">
            <span className="stars">⭐ {product.rating?.rate}</span>
            <span className="reviews-count">({product.rating?.count} reviews)</span>
          </div>
          <div className="detail-price">${product.price.toFixed(2)}</div>
          
          <div className="detail-description">
            <h3 className="description-title">Description</h3>
            <p>{product.description}</p>
          </div>
          
          <div className="detail-actions">
            <button 
              className="btn btn-primary add-cart-large"
              onClick={() => addToCart(product)}
            >
              <FiShoppingCart size={20} /> Add to Cart
            </button>
            <button 
              className={`btn btn-outline detail-wishlist-btn ${isWishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              <FiHeart size={20} className={isWishlisted ? 'fill-current' : ''} />
              {isWishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
