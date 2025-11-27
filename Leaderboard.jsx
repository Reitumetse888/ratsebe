import React from 'react';

const Leaderboard = ({ users, currentUser }) => {
  const sortedUsers = [...users].sort((a, b) => b.points - a.points);
  
  return (
    <div className="leaderboard">
      <h2>🏆 Leaderboard</h2>
      <div className="leaderboard-list">
        {sortedUsers.map((user, index) => (
          <div 
            key={user.id} 
            className={`leaderboard-item ${user.id === currentUser.id ? 'current-user' : ''}`}
          >
            <span className="rank">#{index + 1}</span>
            <span className="username">{user.username}</span>
            <span className="points">{user.points} pts</span>
            <span className="level">{user.level}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;