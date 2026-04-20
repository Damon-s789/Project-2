import { FiSearch } from 'react-icons/fi';
import './SearchBar.css';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search-bar">
      <FiSearch className="search-icon" size={20} />
      <input 
        type="text" 
        className="input-field search-input"
        placeholder="Search products (e.g. laptop, clothing)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
