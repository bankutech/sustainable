import { useState } from 'react';
import './QuizViewer.css';

export default function QuizViewer({ questions }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  if (!questions || questions.length === 0) {
    return <div className="quiz-viewer-container glass-panel"><p>No quiz available for this unit yet.</p></div>;
  }

  const handleOptionClick = (index) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowScore(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowScore(false);
  };

  return (
    <div className="quiz-viewer-container glass-panel animate-fade-in">
      <div className="quiz-header">
        <span className="quiz-icon">❓</span>
        <h3>Practice Quiz</h3>
      </div>
      
      {showScore ? (
        <div className="quiz-score-section">
          <h2>You scored {score} out of {questions.length}</h2>
          <button className="quiz-btn" onClick={resetQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div className="quiz-question-section">
          <div className="quiz-progress">
            <span>Question {currentQuestion + 1}</span> / {questions.length}
          </div>
          <div className="quiz-question-text">
            {questions[currentQuestion].questionText}
          </div>
          <div className="quiz-options">
            {questions[currentQuestion].options.map((option, index) => {
              let optionClass = "quiz-option";
              if (isAnswered) {
                if (index === questions[currentQuestion].correctAnswer) {
                  optionClass += " correct";
                } else if (index === selectedOption) {
                  optionClass += " incorrect";
                }
              }

              return (
                <button
                  key={index}
                  className={optionClass}
                  onClick={() => handleOptionClick(index)}
                  disabled={isAnswered}
                >
                  {option}
                </button>
              );
            })}
          </div>
          
          {isAnswered && (
            <div className="quiz-explanation animate-fade-in">
              <p><strong>Explanation:</strong> {questions[currentQuestion].explanation}</p>
              <button className="quiz-btn next-btn" onClick={handleNextQuestion}>
                {currentQuestion + 1 === questions.length ? 'Finish Quiz' : 'Next Question'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
