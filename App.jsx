import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Navigation from './components/Layout/Navigation';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Play from './pages/Play';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import Login from './components/Auth/Login';
import { challenges } from './data/challenges';
import './styles/App.css';

function App() {
  const [user, setUser] = useState(null);
  const [userProgress, setUserProgress] = useState({});
  const [completedChallenges, setCompletedChallenges] = useState(new Set());
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is already logged in from localStorage
    const savedUser = localStorage.getItem('cyberQuestSignedInUser');
    
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setIsLoggedIn(true);
      
      // Load user-specific progress
      const userProgressKey = `cyberQuestProgress_${userData.username}`;
      const savedProgress = localStorage.getItem(userProgressKey);
      
      if (savedProgress) {
        const progressData = JSON.parse(savedProgress);
        setUserProgress(progressData);
        
        // Create completed challenges set
        const completed = new Set();
        Object.keys(progressData).forEach(id => completed.add(parseInt(id)));
        setCompletedChallenges(completed);
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('cyberQuestSignedInUser', JSON.stringify(userData));
    
    // Load user-specific progress for this user
    const userProgressKey = `cyberQuestProgress_${userData.username}`;
    const savedProgress = localStorage.getItem(userProgressKey);
    
    if (savedProgress) {
      const progressData = JSON.parse(savedProgress);
      setUserProgress(progressData);
      
      const completed = new Set();
      Object.keys(progressData).forEach(id => completed.add(parseInt(id)));
      setCompletedChallenges(completed);
    } else {
      // New user - start with empty progress
      setUserProgress({});
      setCompletedChallenges(new Set());
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setUserProgress({});
    setCompletedChallenges(new Set());
    localStorage.removeItem('cyberQuestSignedInUser');
  };

  const updateProgress = (challengeId, points) => {
    const userProgressKey = `cyberQuestProgress_${user.username}`;
    
    const newProgress = {
      ...userProgress,
      [challengeId]: { 
        completed: true, 
        points, 
        timestamp: new Date().toISOString() 
      }
    };
    
    setUserProgress(newProgress);
    setCompletedChallenges(prev => new Set([...prev, challengeId]));
    
    // Save to user-specific storage
    localStorage.setItem(userProgressKey, JSON.stringify(newProgress));
    
    // Update user points
    if (user) {
      const updatedUser = {
        ...user,
        points: user.points + points
      };
      setUser(updatedUser);
      
      // Update user data in storage
      localStorage.setItem('cyberQuestSignedInUser', JSON.stringify(updatedUser));
      
      // Also update in users database if signed up
      const existingUsers = JSON.parse(localStorage.getItem('cyberQuestUsers') || '{}');
      if (existingUsers[user.username]) {
        existingUsers[user.username] = updatedUser;
        localStorage.setItem('cyberQuestUsers', JSON.stringify(existingUsers));
      }
    }
  };

  // Show login if not logged in
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="app">
        <Header user={user} points={user?.points} onLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route 
              path="/learn" 
              element={<Learn challenges={challenges} />} 
            />
            <Route 
              path="/play" 
              element={
                <Play 
                  challenges={challenges}
                  userProgress={userProgress}
                  onChallengeComplete={updateProgress}
                  completedChallenges={completedChallenges}
                />
              } 
            />
            <Route 
              path="/profile" 
              element={
                <Profile 
                  user={user} 
                  userProgress={userProgress}
                  challenges={challenges}
                />
              } 
            />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Navigation />
      </div>
    </Router>
  );
}

export default App;