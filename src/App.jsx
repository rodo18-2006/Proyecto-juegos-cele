import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import Navbar from "./components/Navbar";
import HomeGames from "./components/Home";
import Games from "./components/Games";
import GameMemory from "./components/GameMemory";
import GameWord from "./components/GameWord";
import GameMatch from "./components/GameMatch";
import GameQuiz from "./components/GameQuiz";
import Profile from "./components/Profile";
import Footer from "./components/Footer";

import HomeEdu from "./assets/Home";
import Servicios from "./assets/Servicios";
import SobreNosotros from "./assets/SobreNosotros";
import Contacto from "./assets/Contacto";

import { UserProvider } from "./assets/context/UserContext"; 
import "./main.css";

function App() {
  return (
    <UserProvider>
      {" "}
      
      <Router>
        <div className="app-container">
          <Navbar />
          <div className="content-wrapper">
            <Routes>
              <Route path="/" element={<HomeGames />} />

              <Route path="/games" element={<Games />} />
              <Route path="/games/memory" element={<GameMemory />} />
              <Route path="/games/word" element={<GameWord />} />
              <Route path="/games/match" element={<GameMatch />} />
              <Route path="/games/quiz" element={<GameQuiz />} />

              <Route path="/profile" element={<Profile />} />

              <Route path="/home" element={<HomeEdu />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/sobre-nosotros" element={<SobreNosotros />} />
              <Route path="/contacto" element={<Contacto />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;
