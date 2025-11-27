import React, { useState } from 'react';

const LearningModule = ({ module }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="learning-module">
      <button 
        className="module-header"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="module-icon">{module.icon}</div>
        <div className="module-info">
          <h3>{module.title}</h3>
          <p>{module.description}</p>
        </div>
        <span className="expand-btn">
          {isExpanded ? '−' : '+'}
        </span>
      </button>
      
      {isExpanded && (
        <div 
          className="module-content"
          dangerouslySetInnerHTML={{ __html: module.content }}
        />
      )}
    </div>
  );
};

export default LearningModule;