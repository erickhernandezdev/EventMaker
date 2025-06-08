// /components/SearchBar.jsx
import { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch, delay = 500, placeholder = "Buscar..." }) {
  const [query, setQuery] = useState('');
  const [timeoutId, setTimeoutId] = useState(null);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    // Debounce: espera unos milisegundos antes de hacer la búsqueda
    if (timeoutId) clearTimeout(timeoutId);

    const newTimeout = setTimeout(() => {
      onSearch(value);
    }, delay);

    setTimeoutId(newTimeout);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={query}
        onChange={handleChange}
      />
    </div>
  );
}

export default SearchBar;
