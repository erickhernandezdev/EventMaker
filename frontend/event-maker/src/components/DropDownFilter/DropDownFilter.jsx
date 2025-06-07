import React, { useState } from 'react';
import './DropDownFilter.css';

const AdminFilterDropdownDebug = ({ onSelect, options = [] }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option) => {
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <div className="filter-dropdown-container">
      <button 
        className="filter-dropdown-toggle" 
        onClick={() => setIsOpen(o => !o)}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        Filtrar {isOpen ? '▲' : '▼'}
      </button>
      {isOpen && options.length > 0 && (
        <ul className="filter-dropdown-menu">
          {options.map(opt => (
            <li
              key={opt.value || opt} // Soporta objetos o strings
              className="filter-dropdown-item"
              onClick={() => handleSelect(opt)}
            >
              {opt.label || opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminFilterDropdownDebug;