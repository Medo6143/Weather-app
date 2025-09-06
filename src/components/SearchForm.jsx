import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

const SearchForm = ({ onSearch, loading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <div className="search-section">
      <form onSubmit={handleSubmit}>
        <div className="search-container">
          <div className="search-icon">
            <MapPin size={20} />
          </div>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search for a city..."
            className="search-input"
            disabled={loading}
          />
          <button 
            type="submit" 
            className="search-button"
            disabled={loading || !city.trim()}
          >
            {loading ? (
              <div className="loading-spinner"></div>
            ) : (
              <Search size={20} />
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;