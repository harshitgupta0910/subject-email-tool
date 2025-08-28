import React from 'react';
import './RecentHistory.css';

const RecentHistory = ({ history, onSelectHistory }) => {
  if (!history || history.length === 0) {
    return (
      <div className="recent-history">
        <h3>📋 Recent Subject Lines</h3>
        <p className="no-history">No recent subject lines. Start testing to see your history here!</p>
      </div>
    );
  }

  return (
    <div className="recent-history">
      <h3>📋 Recent Subject Lines</h3>
      <div className="history-list">
        {history.map((item, index) => (
          <div 
            key={index} 
            className="history-item"
            onClick={() => onSelectHistory(item)}
            title="Click to use this subject line"
          >
            <div className="history-text">
              {item}
            </div>
            <div className="history-meta">
              <span className="history-length">{item.length} chars</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="history-actions">
        <button 
          className="clear-history"
          onClick={() => {
            localStorage.removeItem('subjectLineHistory');
            window.location.reload();
          }}
        >
          🗑️ Clear History
        </button>
      </div>
    </div>
  );
};

export default RecentHistory;