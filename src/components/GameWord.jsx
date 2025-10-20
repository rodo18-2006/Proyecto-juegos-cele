import { useState, useEffect, useContext } from "react";
import "../main.css";
import { UserContext } from "../assets/context/UserContext";

const words = [
  { spanish: "Perro 🐶", english: "DOG" },
  { spanish: "Gato 🐱", english: "CAT" },
  { spanish: "Sol ☀️", english: "SUN" },
  { spanish: "Luna 🌙", english: "MOON" },
  { spanish: "Libro 📖", english: "BOOK" },
  { spanish: "Manzana 🍎", english: "APPLE" },
  { spanish: "Casa 🏠", english: "HOUSE" },
  { spanish: "Escuela 🏫", english: "SCHOOL" },
  { spanish: "Pelota ⚽", english: "BALL" },
  { spanish: "Auto 🚗", english: "CAR" },
];

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function GameWord() {
  const { addScore } = useContext(UserContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [letters, setLetters] = useState([]);
  const [userAnswer, setUserAnswer] = useState([]);
  const [message, setMessage] = useState("");
  const [answerStatus, setAnswerStatus] = useState(""); 

  const currentWord = words[currentIndex];

  useEffect(() => {
    setLetters(shuffleArray(currentWord.english.split("")));
    setUserAnswer([]);
    setMessage("");
    setAnswerStatus("");
  }, [currentIndex]);

  const handleLetterClick = (letter, index) => {
    setUserAnswer([...userAnswer, letter]);
    setLetters(letters.filter((_, i) => i !== index));
  };

  const handleUndo = () => {
    if (userAnswer.length === 0) return;
    const lastLetter = userAnswer[userAnswer.length - 1];
    setLetters(shuffleArray([...letters, lastLetter]));
    setUserAnswer(userAnswer.slice(0, -1));
    setAnswerStatus("");
    setMessage("");
  };

  useEffect(() => {
    const answerStr = userAnswer.join("");
    if (answerStr === currentWord.english) {
      setMessage("✅ Correct! Well done 👏");
      addScore(1); 
      setAnswerStatus("correct");
      setTimeout(() => nextWord(), 1000);
    } else if (userAnswer.length === currentWord.english.length) {
      setMessage("❌ Oops... try again");
      setAnswerStatus("wrong");
      setTimeout(() => {
        handleUndo();
        setMessage("");
      }, 800);
    }
  }, [userAnswer]);

  const nextWord = () => {
    const nextIndex = (currentIndex + 1) % words.length;
    setCurrentIndex(nextIndex);
  };

  const reset = () => {
    setLetters(shuffleArray(currentWord.english.split("")));
    setUserAnswer([]);
    setMessage("");
    setAnswerStatus("");
  };

  return (
    <div className="game-container">
      <h2>🧩 Word Builder</h2>
      <p>
        Word {currentIndex + 1} of {words.length}
      </p>
      <p>
        Build the English word for: <strong>{currentWord.spanish}</strong>
      </p>

      <div className="letters-container">
        {letters.map((letter, index) => (
          <button
            key={index}
            onClick={() => handleLetterClick(letter, index)}
            className="letter-btn"
          >
            {letter}
          </button>
        ))}
      </div>

      <div className="answer-box">
        {userAnswer.map((l, i) => (
          <span
            key={i}
            className={`answer-letter ${
              answerStatus === "correct"
                ? "correct"
                : answerStatus === "wrong"
                ? "wrong"
                : ""
            }`}
          >
            {l}
          </span>
        ))}
      </div>

      <div className="controls">
        <button onClick={handleUndo} className="btn-undo">
          🔄 Undo
        </button>
        <button onClick={reset} className="btn-reset">
          🔁 Reset
        </button>
      </div>

      {message && (
        <p
          className={`message ${
            answerStatus === "correct"
              ? "correct"
              : answerStatus === "wrong"
              ? "wrong"
              : ""
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}

export default GameWord;
