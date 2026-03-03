import React from "react";
import GameHeader from "./components/GameHeader";
import Card from "./components/Card";

const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
];

const App = () => {
  return (
    <div className="app">
      <GameHeader score={3} moves={10} />
      <div className="cards-grid">
        {/* Game board will go here */}
        {
          /* Example card rendering */
          cardValues.map((card, index) => (
            <Card key={index} card={card} />
          ))
        }
      </div>
    </div>
  );
};

export default App;
