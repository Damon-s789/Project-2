import './ProductGrid.css';

const ProductGrid = ({ children }) => {
  return (
    <div className="product-grid">
      {children}
    </div>
  );
};

export default ProductGrid;
