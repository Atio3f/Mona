import React, { useState } from "react";
import "../css/SearchBar.css";

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleInputChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    console.log("fdef");

    // Appeler la fonction passée par la prop onSearch
    if (typeof onSearch === "function") {
      onSearch(term);
    }
  };

  return (
    <input
      type="text"
      placeholder="Rechercher un lieu"
      value={searchTerm}
      onChange={handleInputChange}
      className="search-input"
    />
  );
};

export default SearchBar;