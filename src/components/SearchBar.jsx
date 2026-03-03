import React from 'react';
import './SearchBar.css';

const SearchBar = ({ query, onChange }) => {
  return (
    <input
      type="text"
      placeholder="🔍 Search food..."
      value={query}
      onChange={(e) => onChange(e.target.value)}
      className="search-bar"
    />
  );
};

export default SearchBar;
