import { useContext } from "react";
import { UserContext } from "../assets/context/UserContext";
import { ProgressBar } from "react-bootstrap";
import "../main.css";

function Profile() {
  const { user } = useContext(UserContext);
  const maxScore = 50; 
  const progress = Math.min((user.score / maxScore) * 100, 100);

  return (
    <div className="profile-container">
      <h1>👤 {user.name}</h1>
      <p>
        Your total score: <strong>{user.score}</strong>
      </p>
      <ProgressBar now={progress} label={`${Math.floor(progress)}%`} />
      <p>Keep playing to earn more stars! 🌟</p>
    </div>
  );
}

export default Profile;
