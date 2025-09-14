import React from 'react';
import './Filters.css';

function Filters({
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  onVegOnlyChange
}) {
  const categories = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES'];

  return (
    <div className="filters-container">
      <div className="category-tabs">
        {categories.map(category => (
          <button
            key={category}
            className={`category-tab ${activeCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="filters-left">
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <label className="veg-only-toggle">
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => onVegOnlyChange(e.target.checked)}
          />
          Veg Only
        </label>
      </div>
    </div>
  );
}

export default Filters;
