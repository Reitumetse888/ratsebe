import React from 'react';
import UserDashboard from '../components/Dashboard/UserDashboard';

const Profile = ({ user, userProgress, challenges }) => {
  if (!user) {
    return (
      <div className="profile-page">
        <div className="page-header">
          <h1>Profile</h1>
          <p>Please sign in to view your profile</p>
        </div>
      </div>
    );
  }

  const completedChallenges = Object.keys(userProgress);
  const totalPoints = Object.values(userProgress).reduce((sum, p) => sum + p.points, 0);
  const completionPercentage = Math.round((completedChallenges.length / challenges.length) * 100);

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>Your CyberGuardian Profile</h1>
        <p>Track your progress and achievements</p>
        
        <div className="profile-stats">
          <div className="profile-stat">
            <h3>{completedChallenges.length}</h3>
            <p>Challenges Completed</p>
          </div>
          <div className="profile-stat">
            <h3>{totalPoints}</h3>
            <p>Total Points</p>
          </div>
          <div className="profile-stat">
            <h3>{completionPercentage}%</h3>
            <p>Completion Rate</p>
          </div>
          <div className="profile-stat">
            <h3>{user.level}</h3>
            <p>Current Level</p>
          </div>
        </div>
      </div>

      <UserDashboard 
        user={user} 
        progress={userProgress} 
        challenges={challenges} 
      />

      <div className="progress-section">
        <h2>Your Completed Challenges</h2>
        {completedChallenges.length === 0 ? (
          <p className="text-center">No challenges completed yet. Start playing to earn your first points!</p>
        ) : (
          <div className="completed-challenges">
            {completedChallenges.map(challengeId => {
              const challenge = challenges.find(c => c.id === parseInt(challengeId));
              const progress = userProgress[challengeId];
              return challenge ? (
                <div key={challengeId} className="completed-challenge">
                  <h4>{challenge.title}</h4>
                  <p>⭐ {challenge.points} points</p>
                  <p>Completed: {new Date(progress.timestamp).toLocaleDateString()}</p>
                  <p>Difficulty: <span style={{ 
                    color: challenge.difficulty === 'easy' ? '#4CAF50' : 
                           challenge.difficulty === 'medium' ? '#FF9800' : '#F44336'
                  }}>{challenge.difficulty}</span></p>
                </div>
              ) : null;
            })}
          </div>
        )}
      </div>

      <div className="progress-section">
        <h2>Next Level Goals</h2>
        <div className="goals-list">
          <div className="goal-item">
            <span>🎯 Reach 500 points to advance to Intermediate level</span>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${Math.min((totalPoints / 500) * 100, 100)}%` }}
              />
            </div>
            <span>{totalPoints}/500 points</span>
          </div>
          <div className="goal-item">
            <span>🏆 Complete all challenges to become a Cyber Guardian Master</span>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            <span>{completedChallenges.length}/{challenges.length} challenges</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;