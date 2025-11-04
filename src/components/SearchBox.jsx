import React, { memo, useCallback } from "react";

const SearchBox = memo(
  ({ searchTerm, onSearchChange, placeholder = "Search users..." }) => {
    const handleSearchChange = useCallback(
      (e) => {
        onSearchChange(e.target.value);
      },
      [onSearchChange]
    );

    return (
      <div className="search-box">
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder={placeholder}
          className="search-input"
        />
      </div>
    );
  }
);

SearchBox.displayName = "SearchBox";

export default SearchBox;
