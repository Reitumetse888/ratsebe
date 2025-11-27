import React from 'react';

const Button = ({ children, onClick, variant = 'primary', disabled = false, type = 'button' }) => {
  const baseStyle = {
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease',
    opacity: disabled ? 0.6 : 1
  };

  const variants = {
    primary: {
      background: '#667eea',
      color: 'white'
    },
    secondary: {
      background: '#95a5a6',
      color: 'white'
    },
    success: {
      background: '#27ae60',
      color: 'white'
    }
  };

  const style = {
    ...baseStyle,
    ...variants[variant]
  };

  return (
    <button 
      style={style} 
      onClick={onClick} 
      disabled={disabled}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;