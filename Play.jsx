import React, { useState } from 'react';
import ChallengeList from '../components/Challenges/ChallengeList';
import ChallengeModal from '../components/Challenges/ChallengeModal';

const Play = ({ challenges, userProgress, onChallengeComplete, completedChallenges }) => {
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleChallengeClick = (challenge) => {
    setSelectedChallenge(challenge);
    setShowModal(true);
  };

  const handleSubmitAnswer = (challengeId, selectedOptionIndex) => {
    const challenge = challenges.find(c => c.id === challengeId);
    if (challenge && selectedOptionIndex === challenge.correctAnswer) {
      onChallengeComplete(challengeId, challenge.points);
      return { success: true, explanation: challenge.explanation };
    }
    return { 
      success: false, 
      explanation: challenge.explanation,
      correctAnswer: challenge.correctAnswer
    };
  };

  const filteredChallenges = challenges.filter(challenge =>
    challenge.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    challenge.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    challenge.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="play-page">
      <div className="page-header">
        <h1>Cyber Challenges</h1>
        <p>Test your cybersecurity skills through interactive challenges and earn points!</p>
        
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search challenges by title, category, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <ChallengeList
        challenges={filteredChallenges}
        userProgress={userProgress}
        onChallengeClick={handleChallengeClick}
        completedChallenges={completedChallenges}
      />

      {showModal && selectedChallenge && (
        <ChallengeModal
          challenge={selectedChallenge}
          onClose={() => setShowModal(false)}
          onSubmitAnswer={handleSubmitAnswer}
          isCompleted={completedChallenges.has(selectedChallenge.id)}
        />
      )}
    </div>
  );
};

export default Play;