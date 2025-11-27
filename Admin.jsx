import React from 'react';

const Admin = () => {
  // Mock data for admin dashboard
  const adminStats = {
    totalUsers: 150,
    activeUsers: 87,
    challengesCompleted: 423,
    totalPoints: 28500
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p>Monitor platform activity and user progress</p>
      </div>

      <div className="admin-stats">
        <div className="admin-stat">
          <h3>Total Users</h3>
          <p>{adminStats.totalUsers}</p>
        </div>
        <div className="admin-stat">
          <h3>Active Users</h3>
          <p>{adminStats.activeUsers}</p>
        </div>
        <div className="admin-stat">
          <h3>Challenges Completed</h3>
          <p>{adminStats.challengesCompleted}</p>
        </div>
        <div className="admin-stat">
          <h3>Total Points Earned</h3>
          <p>{adminStats.totalPoints}</p>
        </div>
      </div>

      <div className="progress-section">
        <h2>Platform Analytics</h2>
        <p>This section would contain detailed analytics about user engagement, challenge completion rates, and other metrics in a real application.</p>
        
        <div className="admin-notes">
          <h3>Admin Features:</h3>
          <ul>
            <li>User management and progress tracking</li>
            <li>Challenge creation and modification</li>
            <li>Platform analytics and reporting</li>
            <li>Content management for learning modules</li>
            <li>Flag verification and challenge validation</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Admin;