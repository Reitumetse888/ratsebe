import React, { useState, useEffect } from 'react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  
  // Load registered users from localStorage on component mount
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const savedUsers = localStorage.getItem('cyberQuestRegisteredUsers');
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  // Save registered users to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cyberQuestRegisteredUsers', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (username && password) {
      setLoading(true);
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (isSignUp) {
          // Handle registration
          if (password !== confirmPassword) {
            alert("Passwords don't match!");
            setLoading(false);
            return;
          }

          // Check if username already exists
          const userExists = registeredUsers.find(user => user.username === username);
          if (userExists) {
            alert('Username already exists! Please choose a different username.');
            setLoading(false);
            return;
          }

          const newUser = {
            id: Date.now(),
            username: username,
            email: email,
            password: password, // Store for demo (in real app, this would be hashed)
            points: 0,
            level: 'Beginner',
            role: 'student',
            createdAt: new Date().toISOString()
          };

          // Add to registered users
          setRegisteredUsers(prev => [...prev, newUser]);
          
          // Show success message and switch to login
          setRegistrationSuccess(true);
          alert('Account created successfully! Please log in with your credentials.');
          
          // Reset form and switch to login mode
          setUsername('');
          setPassword('');
          setEmail('');
          setConfirmPassword('');
          setIsSignUp(false);
        } else {
          // Handle login
          const existingUser = registeredUsers.find(user => 
            user.username === username && user.password === password
          );
          
          if (!existingUser) {
            alert('Invalid credentials! Please check your username and password.');
            setLoading(false);
            return;
          }
          
          // Login successful - create frontend user object (without password)
          const frontendUser = {
            id: existingUser.id,
            username: existingUser.username,
            email: existingUser.email,
            points: existingUser.points || 0,
            level: existingUser.level || 'Beginner',
            role: existingUser.role || 'student'
          };
          
          // Store current user session
          localStorage.setItem('cyberQuestCurrentUser', JSON.stringify(frontendUser));
          localStorage.setItem('cyberQuestToken', 'demo-token-' + Date.now());
          
          onLogin(frontendUser);
        }
      } catch (error) {
        console.error('Authentication error:', error);
        alert('An error occurred. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const toggleSignUp = () => {
    setIsSignUp(!isSignUp);
    setRegistrationSuccess(false);
    setEmail('');
    setConfirmPassword('');
    // Clear password fields when switching modes
    setPassword('');
    setConfirmPassword('');
  };

  // Check if there are any registered users to show appropriate message
  const hasRegisteredUsers = registeredUsers.length > 0;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'white', padding: '2rem', borderRadius: '15px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)', width: '90%', maxWidth: '400px'
      }}>
        <h2 style={{ color: '#2c3e50', marginBottom: '1.5rem', textAlign: 'center' }}>
          {isSignUp ? 'Create Your Account' : 'Login to CyberGuardian Quest'}
        </h2>

        {registrationSuccess && (
          <div style={{
            background: '#d4edda',
            color: '#155724',
            padding: '0.75rem',
            borderRadius: '4px',
            marginBottom: '1rem',
            border: '1px solid #c3e6cb',
            textAlign: 'center'
          }}>
            ✅ Registration successful! Please log in with your credentials.
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Username:
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
              disabled={loading}
              style={{
                width: '100%', padding: '0.8rem', border: '2px solid #ddd',
                borderRadius: '8px', fontSize: '1rem'
              }}
            />
          </div>

          {isSignUp && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Email:
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                disabled={loading}
                style={{
                  width: '100%', padding: '0.8rem', border: '2px solid #ddd',
                  borderRadius: '8px', fontSize: '1rem'
                }}
              />
            </div>
          )}
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Password:
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSignUp ? "Create a password" : "Enter your password"}
              required
              disabled={loading}
              style={{
                width: '100%', padding: '0.8rem', border: '2px solid #ddd',
                borderRadius: '8px', fontSize: '1rem'
              }}
            />
          </div>

          {isSignUp && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Confirm Password:
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
                disabled={loading}
                style={{
                  width: '100%', padding: '0.8rem', border: '2px solid #ddd',
                  borderRadius: '8px', fontSize: '1rem'
                }}
              />
            </div>
          )}
          
          <button 
            type="submit" 
            disabled={loading}
            style={{
              background: isSignUp 
                ? 'linear-gradient(135deg, #27ae60, #2ecc71)' 
                : 'linear-gradient(135deg, #3498db, #2980b9)',
              color: 'white', border: 'none', padding: '1rem',
              borderRadius: '8px', fontSize: '1.1rem', cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '1rem', fontWeight: 'bold',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Please wait...' : (isSignUp ? 'Create Account' : 'Login')}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <button 
            type="button"
            onClick={toggleSignUp}
            disabled={loading}
            style={{
              background: 'transparent',
              color: '#3498db', 
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '0.9rem',
              textDecoration: 'underline',
              opacity: loading ? 0.7 : 1
            }}
          >
            {isSignUp ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
          </button>
        </div>
        
        <p style={{ color: '#666', fontSize: '0.9rem', textAlign: 'center', marginTop: '1rem' }}>
          {isSignUp 
            ? 'Create your account to start your cybersecurity journey!' 
            : hasRegisteredUsers 
              ? 'Login with your registered account to continue learning'
              : 'Please sign up first to create your account!'
          }
        </p>

        {!isSignUp && !hasRegisteredUsers && (
          <div style={{ 
            textAlign: 'center', 
            marginTop: '0.5rem',
            padding: '0.75rem',
            background: '#fff3cd',
            border: '1px solid #ffeaa7',
            borderRadius: '6px'
          }}>
            <p style={{ 
              color: '#856404', 
              fontSize: '0.9rem', 
              margin: 0,
              fontWeight: 'bold'
            }}>
              📝 No accounts yet. Please sign up first!
            </p>
          </div>
        )}

        {!isSignUp && hasRegisteredUsers && (
          <div style={{ 
            textAlign: 'center', 
            marginTop: '0.5rem',
            padding: '0.5rem',
            background: '#d1ecf1',
            border: '1px solid #bee5eb',
            borderRadius: '4px'
          }}>
            <p style={{ 
              color: '#0c5460', 
              fontSize: '0.8rem', 
              margin: 0
            }}>
              {registeredUsers.length} user{registeredUsers.length !== 1 ? 's' : ''} registered
            </p>
          </div>
        )}

        {/* Registration Instructions */}
        {!hasRegisteredUsers && isSignUp && (
          <div style={{ 
            textAlign: 'center', 
            marginTop: '1rem',
            padding: '0.75rem',
            background: '#e7f3ff',
            border: '1px solid #b3d9ff',
            borderRadius: '6px'
          }}>
            <p style={{ 
              color: '#004085', 
              fontSize: '0.8rem', 
              margin: 0,
              fontWeight: 'bold'
            }}>
              🔐 After registration, you will be redirected to login
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;