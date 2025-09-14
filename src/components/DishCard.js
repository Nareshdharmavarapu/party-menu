
import React from 'react';
import './DishCard.css';

function DishCard({
  dish,
  onAddDish,
  onRemoveDish,
  isSelected,
  onViewIngredients
}) {
  return (
    <div className={`dish-card ${isSelected ? 'selected' : ''}`}>
      <img src={dish.image} alt={dish.name} className="dish-image"/>
      <div className="dish-content">
        <h3 className="dish-name">{dish.name}</h3>
        <p className="dish-description">{dish.description}</p>
        <div className="dish-actions">
          {isSelected ? (
            <button
              className="remove-button"
              onClick={() => onRemoveDish(dish.id)}
            >
              Remove
            </button>
          ) : (
            <button
              className="add-button"
              onClick={() => onAddDish(dish.id)}
            >
              Add
            </button>
          )}
          <button
            className="ingredients-button"
            onClick={() => onViewIngredients(dish)}
          >
            Ingredients
          </button>
        </div>
      </div>
    </div>
  );
}

export default DishCard;


