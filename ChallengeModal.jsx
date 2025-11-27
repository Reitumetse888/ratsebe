import React, { useState } from 'react';

const ChallengeModal = ({ challenge, onClose, onSubmitAnswer, isCompleted }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    const result = onSubmitAnswer(challenge.id, selectedOption);
    setResult(result);
    setShowResult(true);
  };

  const handleClose = () => {
    setSelectedOption(null);
    setShowResult(false);
    setResult(null);
    onClose();
  };

  const handleTryAgain = () => {
    setSelectedOption(null);
    setShowResult(false);
    setResult(null);
  };

  // Check if it's a True/False question
  const isTrueFalse = challenge.type === 'true-false';

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{challenge.title}</h2>
          <button className="close-btn" onClick={handleClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="challenge-info">
            <div className="difficulty-badge">{challenge.difficulty}</div>
            <div className="points-badge">⭐ {challenge.points} points</div>
            {isTrueFalse && <div className="type-badge">✅ True/False</div>}
          </div>

          <div className="challenge-description">
            <p>{challenge.longDescription}</p>
          </div>

          <div 
            className="challenge-content"
            dangerouslySetInnerHTML={{ __html: challenge.content }}
          />

          {!isCompleted && !showResult ? (
            <div className="answer-section">
              <h3>{isTrueFalse ? "Is this statement true or false?" : challenge.question}</h3>
              {isTrueFalse && (
                <div className="true-false-statement">
                  <p className="statement-text">"{challenge.question}"</p>
                </div>
              )}
              <div className={`options-list ${isTrueFalse ? 'true-false-options' : ''}`}>
                {challenge.options.map((option, index) => (
                  <div 
                    key={index}
                    className={`option-item ${selectedOption === index ? 'selected' : ''} ${
                      isTrueFalse ? (index === 0 ? 'true-option' : 'false-option') : ''
                    }`}
                    onClick={() => setSelectedOption(index)}
                  >
                    {isTrueFalse ? (
                      <>
                        <span className="option-icon">
                          {index === 0 ? '✅' : '❌'}
                        </span>
                        <span className="option-text">
                          <strong>{option}</strong>
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="option-letter">
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span className="option-text">{option}</span>
                      </>
                    )}
                  </div>
                ))}
              </div>

              <button 
                className="submit-btn"
                onClick={handleSubmit}
                disabled={selectedOption === null}
              >
                Submit Answer
              </button>
            </div>
          ) : showResult ? (
            <div className={`result-section ${result.success ? 'success' : 'error'}`}>
              <h3>{result.success ? '🎉 Correct!' : '❌ Incorrect'}</h3>
              <div className="explanation">
                <p><strong>Explanation:</strong> {result.explanation}</p>
              </div>
              {result.success ? (
                <button className="continue-btn" onClick={handleClose}>
                  Continue
                </button>
              ) : (
                <button className="try-again-btn" onClick={handleTryAgain}>
                  Try Again
                </button>
              )}
            </div>
          ) : (
            <div className="completed-section">
              <h3>✅ Challenge Completed!</h3>
              <p>You've already completed this challenge and earned {challenge.points} points.</p>
              <button className="continue-btn" onClick={handleClose}>
                Close
              </button>
            </div>
          )}

          {!isCompleted && !showResult && (
            <div className="hint-section">
              <details>
                <summary>💡 Need a hint?</summary>
                <p>{challenge.hint}</p>
              </details>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChallengeModal;