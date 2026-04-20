import { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import SearchBar from '../components/SearchBar';
import { motion } from 'framer-motion';
import './Products.css';

const Products = () => {
  const { products, categories, loading, error } = useProducts();
  
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const filteredProducts = useMemo(() => {
    let result = products;

    // Search filter
    if (debouncedSearch) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All Products') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price Filter
    if (priceRange !== 'all') {
      const [minStr, maxStr] = priceRange.split('-');
      const min = parseInt(minStr, 10);
      if (maxStr) {
         const max = parseInt(maxStr, 10);
         result = result.filter(p => p.price >= min && p.price <= max);
      } else {
         // handle 1000+
         result = result.filter(p => p.price >= min);
      }
    }

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      default:
        // default order by id
        result.sort((a, b) => a.id - b.id);
        break;
    }

    return result;
  }, [products, debouncedSearch, selectedCategory, priceRange, sortBy]);

  return (
    <motion.div 
      className="container page-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <div className="products-layout">
        <aside className="products-sidebar">
          <Filters 
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </aside>
        
        <main className="products-main">
          <div className="products-header">
            <h1 className="title main-title">{selectedCategory}</h1>
            <div className="search-wrapper">
              <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>
          </div>
          
          <div className="products-meta">
            <span className="results-count">Showing {filteredProducts.length} results</span>
          </div>

          {loading ? (
            <div className="loading-state"><div className="spinner"></div></div>
          ) : error ? (
            <div className="error-state">{error}</div>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-state">No products found matching your criteria.</div>
          ) : (
            <ProductGrid>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ProductGrid>
          )}
        </main>
      </div>
    </motion.div>
  );
};

export default Products;
