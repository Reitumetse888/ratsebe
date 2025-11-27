import React from 'react';

const Badge = ({ children, type = 'default' }) => {
  const typeStyles = {
    default: { background: '#95a5a6', color: 'white' },
    success: { background: '#27ae60', color: 'white' },
    warning: { background: '#f39c12', color: 'white' },
    danger: { background: '#e74c3c', color: 'white' },
    info: { background: '#3498db', color: 'white' }
  };

  const style = {
    padding: '0.25rem 0.75rem',
    borderRadius: '15px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    display: 'inline-block',
    ...typeStyles[type]
  };

  return (
    <span style={style}>
      {children}
    </span>
  );
};

export default Badge;