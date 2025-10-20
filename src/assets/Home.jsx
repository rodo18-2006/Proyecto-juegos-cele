import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaGamepad, FaStar, FaCog } from "react-icons/fa";
import "../main.css";

function Home() {
  const wordOfTheDay = { english: "Apple 🍎", spanish: "Manzana" };

  return (
    <div className="home-container">
      <div className="balloons-container">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className={`balloon balloon-${i + 1}`}
            animate={{ y: ["100vh", "-50vh"], x: [0, 20, -20, 0] }}
            transition={{
              repeat: Infinity,
              duration: 10 + i * 2,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="home-title"
      >
        🎈 Learn & Play English! 🇬🇧
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="home-subtitle"
      >
        ¡Aprende inglés jugando, descubriendo y divirtiéndote!
      </motion.p>

      <div className="home-buttons">
        <motion.div whileHover={{ scale: 1.1 }}>
          <Link to="/games" className="home-btn play">
            <FaGamepad /> Play Games
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.1 }}>
          <Link to="/profile" className="home-btn progress">
            <FaStar /> My Progress
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.1 }}>
          <Link to="/settings" className="home-btn settings">
            <FaCog /> Settings
          </Link>
        </motion.div>
      </div>

      <motion.div
        className="word-of-the-day"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <h3>📝 Word of the Day:</h3>
        <p>
          <strong>{wordOfTheDay.english}</strong> - {wordOfTheDay.spanish}
        </p>
      </motion.div>
    </div>
  );
}

export default Home;
