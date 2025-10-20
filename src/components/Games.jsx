import { Link } from "react-router-dom";
import "../main.css";

function Games() {
  return (
    <div className="games-container">
      <h1 className="games-title">🎯 Choose Your Game</h1>
      <p className="games-subtitle">¡Aprende inglés mientras te divertís!</p>

      <div className="games-list">
        <div className="game-card">
          <h2>🧠 Memory Game</h2>
          <p>Encuentra las parejas entre imágenes y palabras en inglés.</p>
          <Link to="/games/memory" className="play-link">
            Play
          </Link>
        </div>

        <div className="game-card">
          <h2>🔤 Word Builder</h2>
          <p>Forma palabras correctas a partir de letras mezcladas.</p>
          <Link to="/games/word" className="play-link">
            Play
          </Link>
        </div>

        <div className="game-card">
          <h2>📝 Match the Word</h2>
          <p>Selecciona la imagen correcta según la palabra en inglés.</p>
          <Link to="/games/match" className="play-link">
            Play
          </Link>
        </div>

        <div className="game-card">
          <h2>🎨 Quiz Colors & Animals</h2>
          <p>Responde preguntas sobre colores, animales y objetos.</p>
          <Link to="/games/quiz" className="play-link">
            Play
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Games;
