import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [breakfast, setBreakfast] = useState("");
  const [lunch, setLunch] = useState("");
  const [dinner, setDinner] = useState("");
  const [snacks, setSnacks] = useState("");
  const [total, setTotal] = useState(null);
  const [remaining, setRemaining] = useState(null);

  const handleCalculate = () => {
    // validation
    if (!name || !goal || !breakfast || !lunch || !dinner || !snacks) {
      alert("Please fill in all fields!");
      return;
    }

    const g = Number(goal);
    const b = Number(breakfast);
    const l = Number(lunch);
    const d = Number(dinner);
    const s = Number(snacks);

    if ([g, b, l, d, s].some((v) => v <= 0)) {
      alert("All calorie values must be positive numbers!");
      return;
    }

    const totalCalories = b + l + d + s;
    const remainingCalories = g - totalCalories;

    setTotal(totalCalories);
    setRemaining(remainingCalories);
  };

  return (
    <div className="container">
      <h1>Calorie Tracker App</h1>

      <div className="form">
        <input type="text" placeholder="Name"
          value={name} onChange={(e) => setName(e.target.value)} />

        <input type="number" placeholder="Daily Calorie Goal"
          value={goal} onChange={(e) => setGoal(e.target.value)} />

        <input type="number" placeholder="Breakfast Calories"
          value={breakfast} onChange={(e) => setBreakfast(e.target.value)} />

        <input type="number" placeholder="Lunch Calories"
          value={lunch} onChange={(e) => setLunch(e.target.value)} />

        <input type="number" placeholder="Dinner Calories"
          value={dinner} onChange={(e) => setDinner(e.target.value)} />

        <input type="number" placeholder="Snacks Calories"
          value={snacks} onChange={(e) => setSnacks(e.target.value)} />

        <button onClick={handleCalculate}>Calculate Calories</button>
      </div>

      {total !== null && (
        <div className="results">
          <h3>Results:</h3>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Daily Goal:</strong> {goal} kcal</p>
          <p><strong>Total Consumed:</strong> {total} kcal</p>
          <p>
            <strong>Remaining:</strong>{" "}
            <span
              style={{
                color: remaining < 0 ? "red" : "green",
                fontWeight: "bold",
              }}
            >
              {remaining} kcal —{" "}
              {remaining < 0
                ? "You exceeded your daily calorie goal!"
                : "You are within your daily goal!"}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
