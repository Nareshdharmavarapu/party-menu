// src/App.js

import React, { useState } from 'react';
import { dishes as allDishes } from './data/mockDishes';
import Filters from './components/Filters';
import DishList from './components/DishList';
import IngredientModal from './components/IngredientModal';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState("STARTER");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [currentDishForModal, setCurrentDishForModal] = useState(null);

  // Filtering logic
  const filteredDishes = allDishes.filter(dish => {
    // Category filter
    if (dish.mealType !== selectedCategory) {
      return false;
    }
    // Veg-only filter
    if (vegOnly && dish.type !== "VEG") {
      return false;
    }
    // Search filter (case-insensitive search in name or description)
    const lowerSearch = searchTerm.toLowerCase();
    if (
      searchTerm &&
      !(
        dish.name.toLowerCase().includes(lowerSearch) ||
        dish.description.toLowerCase().includes(lowerSearch)
      )
    ) {
      return false;
    }
    return true;
  });

  // Handlers
  const handleAddDish = (dishId) => {
    setSelectedDishes(prev => {
      if (!prev.includes(dishId)) {
        return [...prev, dishId];
      }
      return prev;
    });
  };

  const handleRemoveDish = (dishId) => {
    setSelectedDishes(prev => prev.filter(id => id !== dishId));
  };

  const handleViewIngredients = (dish) => {
    setCurrentDishForModal(dish);
  };

  const handleCloseModal = () => {
    setCurrentDishForModal(null);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Party Menu Selection</h1>
      </header>

      <Filters
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        onVegOnlyChange={setVegOnly}
      />

      <DishList
        dishes={filteredDishes}
        selectedDishes={selectedDishes}
        onAddDish={handleAddDish}
        onRemoveDish={handleRemoveDish}
        onViewIngredients={handleViewIngredients}
      />

      <div className="summary">
        <h2>Selected Dishes ({selectedDishes.length})</h2>
        <ul>
          {selectedDishes.map(id => {
            const dish = allDishes.find(d => d.id === id);
            return <li key={id}>{dish ? dish.name : ""}</li>;
          })}
        </ul>
      </div>

      <IngredientModal
        dish={currentDishForModal}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
