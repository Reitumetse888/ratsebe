import React from 'react';
import ChallengeCard from './ChallengeCard';

const ChallengeList = ({ challenges, userProgress, onChallengeClick, completedChallenges }) => {
 const categories = {
  phishing: '🎣 Phishing',
  passwords: '🔐 Passwords',
  social: '👥 Social Engineering',
  privacy: '🛡️ Privacy',
  malware: '🦠 Malware',
  cyberbullying: '🚫 Cyberbullying'  // Add this line
};

  return (
    <div className="challenge-list">
      {Object.entries(categories).map(([key, categoryName]) => {
        const categoryChallenges = challenges.filter(c => c.category === key);
        const completedCount = categoryChallenges.filter(c => completedChallenges.has(c.id)).length;
        
        return (
          <div key={key} className="challenge-category">
            <h2 className="category-title">
              {categoryName} 
              <span className="category-count">
                {completedCount}/{categoryChallenges.length}
              </span>
            </h2>
            
            <div className="challenges-grid">
              {categoryChallenges.map(challenge => (
                <ChallengeCard
                  key={challenge.id}
                  challenge={challenge}
                  isCompleted={completedChallenges.has(challenge.id)}
                  onChallengeClick={onChallengeClick}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ChallengeList;