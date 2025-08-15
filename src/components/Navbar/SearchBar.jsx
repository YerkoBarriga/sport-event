import React from "react";
import './SearchBar.css';
function SearchBar({placeholder="Buscar..." , onSearch}) {
    const handleChange = (event) => {
        if (onSearch) {
            onSearch(event.target.value);
        }
    };
  return (
    <div className="serach-bar-container">
        <input 
        type="search"
        placeholder={placeholder}
        className="search-input"
        onChange={handleChange} />
        <i className="fas fa-search search-icon"></i>
    </div>
  );
}
export default SearchBar;