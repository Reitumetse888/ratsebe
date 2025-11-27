import React from 'react';

const UserDashboard = ({ user, progress, challenges }) => {
  const completedCount = Object.keys(progress).length;
  const totalPoints = Object.values(progress).reduce((sum, p) => sum + p.points, 0);
  
  return (
    <div className="dashboard">
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Completed Challenges</h3>
          <p>{completedCount}/{challenges.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Points</h3>
          <p>{totalPoints}</p>
        </div>
        <div className="stat-card">
          <h3>Current Level</h3>
          <p>{user.level}</p>
        </div>
      </div>
      
      <div className="recent-activity">
        <h3>Recent Activity</h3>
        {completedCount === 0 ? (
          <p>No challenges completed yet. Start playing to earn points!</p>
        ) : (
          <div className="activity-list">
            {Object.entries(progress)
              .slice(-5)
              .reverse()
              .map(([challengeId, data]) => {
                const challenge = challenges.find(c => c.id === parseInt(challengeId));
                return challenge ? (
                  <div key={challengeId} className="activity-item">
                    <span>✅ Completed: {challenge.title}</span>
                    <span>+{challenge.points} points</span>
                  </div>
                ) : null;
              })}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;