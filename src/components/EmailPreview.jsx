import React, { useState } from 'react';
import './EmailPreview.css';

const EmailPreview = ({ subjectLine, fromLine, emailContent }) => {
  const [viewMode, setViewMode] = useState('desktop');

  const formatDate = () => {
    return new Date().toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateSubject = (subject, maxLength) => {
    if (subject.length <= maxLength) return subject;
    return subject.substring(0, maxLength) + '...';
  };

  const renderDesktopPreview = () => (
    <div className="desktop-preview">
      <div className="email-header">
        <div className="email-from">
          <div className="sender-avatar">
            {fromLine.charAt(0).toUpperCase()}
          </div>
          <div className="sender-info">
            <div className="sender-name">{fromLine}</div>
            <div className="email-date">{formatDate()}</div>
          </div>
        </div>
        <div className="email-actions">
          <button className="action-btn">⭐</button>
          <button className="action-btn">📁</button>
          <button className="action-btn">🗑️</button>
        </div>
      </div>
      
      <div className="email-subject">
        <h2>{subjectLine || 'Your subject line will appear here'}</h2>
      </div>
      
      <div className="email-body">
        <div className="email-content">
          {emailContent || 'Your email content will appear here...'}
        </div>
      </div>
    </div>
  );

  const renderMobilePreview = () => (
    <div className="mobile-preview">
      <div className="mobile-email-item">
        <div className="mobile-sender">
          <div className="sender-avatar small">
            {fromLine.charAt(0).toUpperCase()}
          </div>
          <div className="sender-details">
            <div className="sender-name">{fromLine.split('<')[0].trim()}</div>
            <div className="mobile-subject">
              {truncateSubject(subjectLine || 'Subject line preview', 30)}
            </div>
            <div className="mobile-preview-text">
              {emailContent ? emailContent.substring(0, 50) + '...' : 'Email preview text...'}
            </div>
          </div>
          <div className="mobile-meta">
            <div className="mobile-time">2:30 PM</div>
            <div className="mobile-star">⭐</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="email-preview-container">
      <div className="preview-header">
        <h2>📱 Email Preview</h2>
        <div className="view-mode-switcher">
          <button 
            className={viewMode === 'desktop' ? 'active' : ''}
            onClick={() => setViewMode('desktop')}
          >
            🖥️ Desktop
          </button>
          <button 
            className={viewMode === 'mobile' ? 'active' : ''}
            onClick={() => setViewMode('mobile')}
          >
            📱 Mobile
          </button>
        </div>
      </div>

      <div className="preview-content">
        {viewMode === 'desktop' ? renderDesktopPreview() : renderMobilePreview()}
      </div>

      <div className="preview-info">
        <div className="truncation-info">
          <h4>Character Limits:</h4>
          <div className="limit-info">
            <span>Desktop Gmail: ~70 chars</span>
            <span>Mobile Gmail: ~30 chars</span>
            <span>Outlook: ~50 chars</span>
          </div>
        </div>
        
        {subjectLine && (
          <div className="preview-analysis">
            <h4>Preview Analysis:</h4>
            <ul>
              <li>Desktop display: {subjectLine.length <= 70 ? '✅ Full subject shown' : '⚠️ Will be truncated'}</li>
              <li>Mobile display: {subjectLine.length <= 30 ? '✅ Full subject shown' : '⚠️ Will be truncated'}</li>
              <li>Character count: {subjectLine.length}/70 (recommended max)</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailPreview;
