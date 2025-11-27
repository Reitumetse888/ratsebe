import React from 'react';

const ChallengeCard = ({ challenge, isCompleted, onChallengeClick }) => {
  const difficultyColors = {
    easy: '#4CAF50',
    medium: '#FF9800',
    hard: '#F44336'
  };

  return (
    <div 
      className={`challenge-card ${isCompleted ? 'completed' : ''}`}
      onClick={() => onChallengeClick(challenge)}
    >
      <div className="challenge-header">
        <h3 className="challenge-title">{challenge.title}</h3>
        {isCompleted && <span className="completed-badge">✅</span>}
      </div>
      
      <p className="challenge-description">{challenge.description}</p>
      
      <div className="challenge-meta">
        <span 
          className="difficulty-badge"
          style={{ backgroundColor: difficultyColors[challenge.difficulty] }}
        >
          {challenge.difficulty}
        </span>
        <span className="points">⭐ {challenge.points} pts</span>
      </div>
      
      <div className="challenge-hint">
        <span className="hint-text">
          💡 {challenge.hint || 'No hints available'}
        </span>
      </div>
    </div>
  );
};

export default ChallengeCard;