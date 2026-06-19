import { useState } from 'react';
import './FlashcardViewer.css';

export default function FlashcardViewer({ flashcards }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!flashcards || flashcards.length === 0) {
    return <div className="flashcard-container glass-panel"><p>No flashcards available for this unit yet.</p></div>;
  }

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % flashcards.length);
    }, 150); // slight delay to allow flip animation to reset
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    }, 150);
  };

  return (
    <div className="flashcard-wrapper animate-fade-in">
      <div className="flashcard-header">
        <span className="flashcard-icon">📇</span>
        <h3>Flashcards</h3>
      </div>
      
      <div className="flashcard-progress">
        Card {currentIndex + 1} of {flashcards.length}
      </div>

      <div className="flashcard-scene" onClick={() => setIsFlipped(!isFlipped)}>
        <div className={`flashcard-card ${isFlipped ? 'is-flipped' : ''}`}>
          <div className="flashcard-face flashcard-front glass-panel">
            <h4>{flashcards[currentIndex].term}</h4>
            <span className="flip-hint">Click to reveal definition</span>
          </div>
          <div className="flashcard-face flashcard-back glass-panel">
            <p>{flashcards[currentIndex].definition}</p>
          </div>
        </div>
      </div>

      <div className="flashcard-controls">
        <button onClick={handlePrev} className="flashcard-btn">← Prev</button>
        <button onClick={handleNext} className="flashcard-btn">Next →</button>
      </div>
    </div>
  );
}
