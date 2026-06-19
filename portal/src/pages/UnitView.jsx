import { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { units } from '../unitsData';
import PdfViewer from '../components/PdfViewer';
import MarkdownViewer from '../components/MarkdownViewer';
import QuizViewer from '../components/QuizViewer';
import FlashcardViewer from '../components/FlashcardViewer';
import './UnitView.css';

export default function UnitView() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('notes');
  const unit = units.find(u => u.id === id);

  useEffect(() => {
    setActiveTab('notes');
  }, [id]);

  if (!unit) {
    return <Navigate to="/" replace />;
  }

  // Hide tabs for standalone PDFs or Q&A that don't have interactive features yet
  const hasInteractiveFeatures = unit.quiz && unit.quiz.length > 0;

  return (
    <div className="unit-view-container animate-fade-in">
      {hasInteractiveFeatures && (
        <div className="unit-tabs">
          <button 
            className={`unit-tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            📖 Read Notes
          </button>
          <button 
            className={`unit-tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
            onClick={() => setActiveTab('quiz')}
          >
            ❓ Practice Quiz
          </button>
          <button 
            className={`unit-tab-btn ${activeTab === 'flashcards' ? 'active' : ''}`}
            onClick={() => setActiveTab('flashcards')}
          >
            📇 Flashcards
          </button>
          {unit.rawFile && (
            <button 
              className={`unit-tab-btn ${activeTab === 'raw' ? 'active' : ''}`}
              onClick={() => setActiveTab('raw')}
            >
              📄 Original Text
            </button>
          )}
        </div>
      )}

      <div className="unit-content-wrapper">
        {activeTab === 'notes' && (
          <div className="pdf-wrapper">
            {unit.type === 'markdown' ? (
              <MarkdownViewer key={`md-${unit.id}`} fileUrl={unit.file} title={unit.title} />
            ) : (
              <PdfViewer key={`pdf-${unit.id}`} fileUrl={unit.file} title={unit.title} />
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <QuizViewer key={`quiz-${unit.id}`} questions={unit.quiz} />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardViewer key={`flash-${unit.id}`} flashcards={unit.flashcards} />
        )}

        {activeTab === 'raw' && unit.rawFile && (
          <div className="pdf-wrapper">
            <MarkdownViewer key={`raw-${unit.id}`} fileUrl={unit.rawFile} title={`${unit.title} (Original Text)`} />
          </div>
        )}
      </div>
    </div>
  );
}
