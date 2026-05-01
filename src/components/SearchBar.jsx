import React, { useState } from "react";
import "./styles/SearchBar.css";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleClear = () => {
    setQuery("");
  };

  return (
    <div className="search-bar">
      <div className="input-wrapper">
        <input
          className="input"
          type="text"
          placeholder="Search for a Recipe..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        {query && (
          <span className="clear-btn" onClick={handleClear}>✕</span>
        )}
      </div>
      <button className="btn1" type="button" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
};

export default SearchBar;