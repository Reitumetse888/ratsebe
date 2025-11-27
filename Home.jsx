import React from 'react';

const Home = ({ user }) => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Welcome to CyberSecurity QuizApp! </h1>
        <p className="hero-subtitle">
          Learn cybersecurity through interactive challenges and protect your digital world
        </p>
        
        {user ? (
          <div className="user-welcome">
            <h2>Hello, {user.username}! </h2>
            <p>Ready to continue your cybersecurity journey?</p>
            <div className="quick-stats">
              <div className="stat-card">
                <h3>⭐ {user.points}</h3>
                <p>Total Points</p>
              </div>
              <div className="stat-card">
                <h3>🎯 {user.level}</h3>
                <p>Current Level</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="guest-welcome">
            <p>Sign in to start your cybersecurity training and earn points!</p>
            <button className="cta-button">Get Started</button>
          </div>
        )}
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">📚</div>
          <h3>Learn</h3>
          <p>Build your knowledge with interactive learning modules covering essential cybersecurity topics</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🎮</div>
          <h3>Play</h3>
          <p>Solve real-world cybersecurity challenges and capture flags to test your skills</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🏆</div>
          <h3>Compete</h3>
          <p>Climb the leaderboard, earn badges, and track your progress as you become a cybersecurity expert</p>
        </div>
      </div>
    </div>
  );
};

export default Home;