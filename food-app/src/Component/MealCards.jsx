import React from "react";
import './Maain.css';

const MealCards = ({ details, setSelectedMeal }) => {
  const defaultMeals = [
    {
      idMeal: '1',
      strMeal: 'Veg Special',
      strMealThumb: 'https://www.themealdb.com/images/category/vegetarian.png',
      strCategory: 'Veg',
      strArea: 'Global',
      strInstructions: 'Delicious vegetarian meal.',
      strYoutube: null
    },
    {
      idMeal: '2',
      strMeal: 'Non-Veg Delight',
      strMealThumb: 'https://www.themealdb.com/images/category/chicken.png',
      strCategory: 'Non-Veg',
      strArea: 'Global',
      strInstructions: 'Tasty chicken dish.',
      strYoutube: null
    },
    {
      idMeal: '3',
      strMeal: 'Burger Blast',
      strMealThumb: 'https://www.themealdb.com/images/category/beef.png',
      strCategory: 'Fast Food',
      strArea: 'Global',
      strInstructions: 'Juicy burger recipe.',
      strYoutube: null
    },
    {
      idMeal: '4',
      strMeal: 'Dessert Treats',
      strMealThumb: 'https://www.themealdb.com/images/category/dessert.png',
      strCategory: 'Sweet',
      strArea: 'Global',
      strInstructions: 'Yummy dessert.',
      strYoutube: null
    },
  ];

  const mealsToShow = details && details.length > 0 ? details : defaultMeals;

  return (
    <>
      <h2 className="head">🍽 Popular Categories</h2>
      <div className="meals">
        {mealsToShow.map(meal => (
          <div key={meal.idMeal} className="meal-card">
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <p>{meal.strMeal}</p>
            <button onClick={() => setSelectedMeal(meal)}>Recipe</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default MealCards;
