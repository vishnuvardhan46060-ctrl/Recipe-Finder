import React from "react";
import "./styles/RecipeModal.css";

const RecipeModal = ({ recipe, onClose }) => {
  if (!recipe) return null;

  // 🔥 Fallback YouTube links
  const youtubeLinks = {
    "Chicken Mandi": "https://www.youtube.com/watch?v=1-SJGQ2HLp8"
  };

  const videoUrl = recipe.strYoutube || youtubeLinks[recipe.strMeal];

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = recipe[`strIngredient${i}`];
    const mea = recipe[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push(`${mea || ""} ${ing}`);
    }
  }

  const steps = recipe.strInstructions
    ? recipe.strInstructions
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter((s) => s.length > 3)
    : [];

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal" onClick={handleOverlayClick}>
      <div className="modal-full" onClick={(e) => e.stopPropagation()}>
        
        <button className="close-btn" onClick={onClose}>×</button>

        <div className="modal-body">
          
          <div className="modal-image">
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
          </div>

          <div className="modal-details">
            <h2>{recipe.strMeal}</h2>

            <p><strong>Category:</strong> {recipe.strCategory}</p>
            <p><strong>Area:</strong> {recipe.strArea}</p>

            <div className="ingredients-section">
              <h3>Ingredients</h3>
              <ul>
                {ingredients.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="instructions">
              <h3>Process:</h3>
              <ol>
                {steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            {/* ✅ YouTube Button */}
            {videoUrl && (
              <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="youtube-link"
              >
                ▶ Watch on YouTube
              </a>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;