import { useState, useContext } from "react";
import "../main.css";
import { UserContext } from "../assets/context/UserContext";

const baseCards = [
  { id: 1, text: "Dog", image: "/images/dog.png" },
  { id: 2, text: "Cat", image: "/images/cat.png" },
  { id: 3, text: "Sun", image: "/images/sun.png" },
  { id: 4, text: "Apple", image: "/images/apple.png" },
];

function shuffleCards(cards) {
  const duplicated = [...cards, ...cards].map((card, index) => ({
    ...card,
    uniqueId: index, 
  }));
  return duplicated.sort(() => Math.random() - 0.5);
}

function GameMemory() {
  const { addScore } = useContext(UserContext);
  const [cards, setCards] = useState(shuffleCards(baseCards));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  const handleFlip = (card) => {
    if (
      flipped.length === 2 ||
      flipped.includes(card.uniqueId) ||
      matched.includes(card.uniqueId)
    )
      return;

    const newFlipped = [...flipped, card.uniqueId];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const firstCard = cards.find((c) => c.uniqueId === newFlipped[0]);
      const secondCard = cards.find((c) => c.uniqueId === newFlipped[1]);

      if (firstCard.text === secondCard.text) {
        setMatched([...matched, firstCard.uniqueId, secondCard.uniqueId]);
        addScore(1); 
        setTimeout(() => setFlipped([]), 500);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  const resetGame = () => {
    setCards(shuffleCards(baseCards));
    setFlipped([]);
    setMatched([]);
  };

  return (
    <div className="memory-container">
      <h1>🧠 Memory Game</h1>
      <p>
        Encuentra las parejas correctas para aprender nuevas palabras en inglés.
      </p>
      <div className="cards-grid">
        {cards.map((card) => (
          <div
            key={card.uniqueId}
            className={`card ${
              flipped.includes(card.uniqueId) ? "flipped" : ""
            } ${matched.includes(card.uniqueId) ? "matched" : ""}`}
            onClick={() => handleFlip(card)}
          >
            {flipped.includes(card.uniqueId) ||
            matched.includes(card.uniqueId) ? (
              <img src={card.image} alt={card.text} className="card-img" />
            ) : (
              <div className="card-back">?</div>
            )}
          </div>
        ))}
      </div>
      <button className="btn-reset" onClick={resetGame}>
        🔁 Reset
      </button>
    </div>
  );
}

export default GameMemory;
