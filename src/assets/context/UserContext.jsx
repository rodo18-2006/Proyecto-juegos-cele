// src/context/UserContext.jsx
import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({ name: "Guest", score: 0 });

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user")) || {
      name: "Guest",
      score: 0,
    };
    setUser(savedUser);
  }, []);

  const addScore = (points = 1) => {
    const newScore = user.score + points;
    const updatedUser = { ...user, score: newScore };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  return (
    <UserContext.Provider value={{ user, addScore, setUser }}>
      {children}
    </UserContext.Provider>
  );
};
