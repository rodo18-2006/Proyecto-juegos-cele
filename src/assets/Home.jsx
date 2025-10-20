import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaGamepad, FaStar, FaCog } from "react-icons/fa";
import "../main.css";

function Home() {
  return (
    <div className="home-container">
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
    </div>
  );
}

export default Home;
