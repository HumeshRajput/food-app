import React, { useState } from "react";
import "./Maain.css"; 
import MealCards from "./MealCards";
import MealInfo from "./MealInfo";

const Mainpage = () => {
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedMeal, setSelectedMeal] = useState(null);

    const handelInput = (event) => setSearch(event.target.value);

    const myFun = async () => {
        if (!search) return;
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
        const jsonData = await res.json();
        setData(jsonData.meals || []);
        setSelectedMeal(null);
    }

    return (
        <div className="container">
            <div className="searchBar">
                <input type="text" placeholder="Enter Your Dishes" onChange={handelInput} />
                <button onClick={myFun}>Search</button>
            </div>

            <MealCards details={data} setSelectedMeal={setSelectedMeal} />

            {selectedMeal && (
                <MealInfo meal={selectedMeal} setSelectedMeal={setSelectedMeal} />
            )}
        </div>
    );
};

export default Mainpage;
