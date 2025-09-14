import React from 'react';
import './IngredientModal.css';

function IngredientModal({ dish, onClose }) {
  if (!dish) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{dish.name}</h2>
        <p>{dish.description}</p>
        <h3>Ingredients</h3>
        <ul className="ingredient-list">
          {dish.ingredients.map((ing, index) => (
            <li key={index}>
              <span className="ingredient-name">{ing.name}</span> - {ing.quantity}
            </li>
          ))}
        </ul>
        <button onClick={onClose} className="close-button">Close</button>
      </div>
    </div>
  );
}

export default IngredientModal;


