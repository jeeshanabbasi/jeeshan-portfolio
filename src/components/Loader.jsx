import React from 'react';
import '../portfolio-theme.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-icon">
        <span className="bracket">&lt;</span>
        <span className="slash">/</span>
        <span className="bracket">&gt;</span>
      </div>
    </div>
  );
};

export default Loader;
