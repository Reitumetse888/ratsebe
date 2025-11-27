import React from 'react';
import ProgressBar from './ProgressBar';

const Header = ({ user, points, onLogout }) => {
  // Calculate level based on points
  const calculateLevel = (points) => {
    if (points < 100) return { level: 'Beginner', color: '#27ae60' };
    if (points < 300) return { level: 'Intermediate', color: '#f39c12' };
    if (points < 600) return { level: 'Advanced', color: '#e74c3c' };
    return { level: 'Expert', color: '#9b59b6' };
  };

  const levelInfo = user ? calculateLevel(points) : { level: 'Beginner', color: '#27ae60' };
  const progress = user ? Math.min((points / 1000) * 100, 100) : 0;
  
  // Inline styles
  const headerStyle = {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '1rem 0',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  };

  const headerContentStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem'
  };

  const logoStyle = {
    flex: 1,
    minWidth: '300px'
  };

  const logoTitleStyle = {
    fontSize: '1.8rem',
    marginBottom: '0.2rem',
    color: 'white'
  };

  const logoSubtitleStyle = {
    fontSize: '1rem',
    opacity: 0.9,
    color: '#ecf0f1'
  };

  const userInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  };

  const userStatsStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '0.5rem'
  };

  const usernameStyle = {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: 'white'
  };

  const statsStyle = {
    display: 'flex',
    gap: '1rem',
    fontSize: '0.9rem',
    alignItems: 'center'
  };

  const pointsStyle = {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: '0.3rem 0.8rem',
    borderRadius: '15px',
    color: '#f1c40f'
  };

  const levelStyle = (color) => ({
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: '0.3rem 0.8rem',
    borderRadius: '15px',
    color: color,
    fontWeight: 'bold'
  });

  const loginBtnStyle = {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.7rem 1.5rem',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
    transition: 'all 0.3s ease'
  };

  const logoutBtnStyle = {
    backgroundColor: 'transparent',
    color: '#e74c3c',
    border: '2px solid #e74c3c',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    marginLeft: '1rem',
    transition: 'all 0.3s ease'
  };

  const [isLoginHovered, setIsLoginHovered] = React.useState(false);
  const [isLogoutHovered, setIsLogoutHovered] = React.useState(false);

  return (
    <header style={headerStyle}>
      <div style={headerContentStyle}>
        <div style={logoStyle}>
          <h1 style={logoTitleStyle}>🛡️ CyberGuardian Quest</h1>
          <p style={logoSubtitleStyle}>Defend Your Digital World</p>
        </div>
        
        <div style={userInfoStyle}>
          {user ? (
            <div style={userStatsStyle}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={usernameStyle}>{user.username}</span>
                <button 
                  style={{
                    ...logoutBtnStyle,
                    backgroundColor: isLogoutHovered ? '#e74c3c' : 'transparent',
                    color: isLogoutHovered ? 'white' : '#e74c3c'
                  }}
                  onMouseEnter={() => setIsLogoutHovered(true)}
                  onMouseLeave={() => setIsLogoutHovered(false)}
                  onClick={onLogout}
                >
                  Logout
                </button>
              </div>
              <div style={statsStyle}>
                <span style={pointsStyle}>⭐ {points} Points</span>
                <span style={levelStyle(levelInfo.color)}>🎯 {levelInfo.level}</span>
              </div>
              <ProgressBar progress={progress} />
            </div>
          ) : (
            <button 
              style={{
                ...loginBtnStyle,
                backgroundColor: isLoginHovered ? '#c0392b' : '#e74c3c',
                transform: isLoginHovered ? 'translateY(-2px)' : 'none'
              }}
              onMouseEnter={() => setIsLoginHovered(true)}
              onMouseLeave={() => setIsLoginHovered(false)}
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;