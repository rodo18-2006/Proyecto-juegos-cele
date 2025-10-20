import React, { useState, useContext } from "react";
import { Card, Button, ProgressBar } from "react-bootstrap";
import "../main.css";
import { UserContext } from "../assets/context/UserContext";
const questions = [
  {
    question: "What color is the sky?",
    options: ["Blue", "Green", "Red", "Yellow"],
    answer: "Blue",
  },
  {
    question: "Which animal says 'Meow'?",
    options: ["Dog", "Cat", "Cow", "Sheep"],
    answer: "Cat",
  },
  {
    question: "How many legs does a spider have?",
    options: ["6", "8", "4", "10"],
    answer: "8",
  },
  {
    question: "Which fruit is yellow?",
    options: ["Apple", "Banana", "Grape", "Cherry"],
    answer: "Banana",
  },
];

const Quiz = () => {
  const { addScore } = useContext(UserContext);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) addScore(1); 

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) setCurrentQuestion(nextQuestion);
    else setShowScore(true);
  };

  return (
    <div className="quiz-container">
      {showScore ? (
        <Card className="quiz-card">
          <h2>Well done! 🎉</h2>
          <p>
            Your score is {score} / {questions.length}
          </p>
        </Card>
      ) : (
        <Card className="quiz-card">
          <ProgressBar
            now={((currentQuestion + 1) / questions.length) * 100}
            label={`${currentQuestion + 1} / ${questions.length}`}
            className="progress-bar"
          />
          <h3 className="question">{questions[currentQuestion].question}</h3>
          <div className="options">
            {questions[currentQuestion].options.map((option, idx) => (
              <Button
                key={idx}
                variant="outline-primary"
                className="option-btn"
                onClick={() => handleAnswer(option)}
              >
                {option}
              </Button>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default Quiz;
