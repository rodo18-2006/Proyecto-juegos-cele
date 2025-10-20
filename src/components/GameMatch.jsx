import { useState, useContext } from "react";
import "../main.css";
import { UserContext } from "../assets/context/UserContext";

const words = [
  { english: "DOG", spanish: "PERRO" },
  { english: "CAT", spanish: "GATO" },
  { english: "SUN", spanish: "SOL" },
  { english: "MOON", spanish: "LUNA" },
  { english: "HOUSE", spanish: "CASA" },
  { english: "APPLE", spanish: "MANZANA" },
  { english: "WATER", spanish: "AGUA" },
  { english: "BOOK", spanish: "LIBRO" },
  { english: "TREE", spanish: "ÁRBOL" },
  { english: "CAR", spanish: "AUTO" },
];

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function GameMatch() {
  const { addScore } = useContext(UserContext);
  const [englishWords, setEnglishWords] = useState(shuffleArray(words));
  const [spanishWords, setSpanishWords] = useState(shuffleArray(words));
  const [selectedEnglish, setSelectedEnglish] = useState(null);
  const [matched, setMatched] = useState([]);
  const [message, setMessage] = useState("");

  const handleEnglishClick = (word) => {
    setSelectedEnglish(word);
  };

  const handleSpanishClick = (spanishWord) => {
    if (!selectedEnglish) return;

    if (selectedEnglish.spanish === spanishWord.spanish) {
      setMatched([...matched, selectedEnglish.english]);
      addScore(1);
      setMessage("✅ Well done!");
      setTimeout(() => setMessage(""), 800);
    } else {
      setMessage("❌ Not correct, try again");
      setTimeout(() => setMessage(""), 1000);
    }

    setSelectedEnglish(null);
  };

  const resetGame = () => {
    setEnglishWords(shuffleArray(words));
    setSpanishWords(shuffleArray(words));
    setMatched([]);
    setMessage("");
  };

  return (
    <div className="game-container">
      <h2>🔤 Match Game</h2>
      <p>Match the English word with its Spanish translation</p>
      <p>
        Matched: <strong>{matched.length}</strong> / {words.length}
      </p>

      <div className="match-columns">
        <div className="column">
          <h3>🇬🇧 English</h3>
          {englishWords.map((word, index) => (
            <button
              key={index}
              onClick={() => handleEnglishClick(word)}
              disabled={matched.includes(word.english)}
              className={`word-btn ${
                selectedEnglish?.english === word.english ? "selected" : ""
              } ${matched.includes(word.english) ? "matched" : ""}`}
            >
              {word.english}
            </button>
          ))}
        </div>

        <div className="column">
          <h3>🇪🇸 Spanish</h3>
          {spanishWords.map((word, index) => (
            <button
              key={index}
              onClick={() => handleSpanishClick(word)}
              disabled={matched.includes(word.english)}
              className={`word-btn ${
                matched.includes(word.english) ? "matched" : ""
              }`}
            >
              {word.spanish}
            </button>
          ))}
        </div>
      </div>

      {message && <p className="message">{message}</p>}

      <div className="controls">
        <button onClick={resetGame} className="btn-reset">
          🔁 Retry
        </button>
      </div>
    </div>
  );
}

export default GameMatch;
