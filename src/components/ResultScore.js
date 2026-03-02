import React from 'react';
import './ResultScore.css';

function ResultScore({ earned = 0, max = 0 }) {
  return (
    <div className="result-score">
      <span className="earned">{earned}</span> / <span className="max">{max}</span>
    </div>
  );
}

export default ResultScore;
