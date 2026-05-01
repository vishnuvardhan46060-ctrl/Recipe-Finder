import React from "react";
import "./styles/RecipeCard.css";

const RecipeCard = ({ recipe, onSelect }) => {
  return (
    <div
      className="recipe-card"
      onClick={() => {
        console.log("clicked:", recipe.strMeal);
        onSelect(recipe);
      }}
    >
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <h3>{recipe.strMeal}</h3>
      <p>{recipe.strCategory}</p>
    </div>
  );
};

export default RecipeCard;