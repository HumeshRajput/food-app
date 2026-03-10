import React from "react";
import './Maain.css';

const MealInfo = ({ meal, setSelectedMeal }) => {
  if (!meal) return null;

  const videoId = meal.strYoutube ? meal.strYoutube.split("v=")[1] : null;

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={() => setSelectedMeal(null)}>&times;</span>
        <h2>{meal.strMeal}</h2>
        <img src={meal.strMealThumb} alt={meal.strMeal} className="modal-img" />
        {meal.strCategory && <p><b>Category:</b> {meal.strCategory}</p>}
        {meal.strArea && <p><b>Area:</b> {meal.strArea}</p>}
        {meal.strInstructions
          ? <p><b>Instructions:</b> {meal.strInstructions}</p>
          : <p><i>No instructions available. more</i></p>
        }

        {videoId
          ? <iframe width="100%" height="315" src={`https://www.youtube.com/embed/${videoId}`} title="Recipe Video" frameBorder="0" allowFullScreen></iframe>
          : <p><i>No video available.</i></p>
        }
      </div>
    </div>
  );
};

export default MealInfo;
