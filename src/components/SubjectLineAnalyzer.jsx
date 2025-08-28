import React from 'react';
import './SubjectLineAnalyzer.css';

const SubjectLineAnalyzer = ({ subjectLine, onSubjectChange }) => {
  // Calculate various metrics
  const length = subjectLine.length;
  const wordCount = subjectLine.trim() ? subjectLine.trim().split(/\s+/).length : 0;
  const hasEmoji = /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]/u.test(subjectLine);
  const hasNumbers = /\d/.test(subjectLine);
  const hasSpecialChars = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(subjectLine);

  // Get length status
  const getLengthStatus = () => {
    if (length === 0) return { status: 'neutral', message: 'Enter a subject line' };
    if (length < 20) return { status: 'warning', message: 'Too short - consider adding more detail' };
    if (length <= 50) return { status: 'good', message: 'Perfect length for most email clients' };
    if (length <= 70) return { status: 'warning', message: 'May get truncated on mobile devices' };
    return { status: 'poor', message: 'Too long - will be truncated' };
  };

  const lengthStatus = getLengthStatus();

  // Generate recommendations
  const getRecommendations = () => {
    const recommendations = [];
    
    if (length === 0) return ['Start by entering a subject line to see analysis'];
    if (length < 20) recommendations.push('Consider adding more descriptive words');
    if (length > 70) recommendations.push('Try to shorten the subject line to under 70 characters');
    if (!hasNumbers && !hasEmoji) recommendations.push('Consider adding numbers or emojis to increase open rates');
    if (wordCount > 10) recommendations.push('Keep it under 10 words for better readability');
    if (!subjectLine.includes('you') && !subjectLine.includes('your')) recommendations.push('Consider making it more personal with "you" or "your"');
    
    if (recommendations.length === 0) {
      recommendations.push('Great subject line! It follows best practices.');
    }
    
    return recommendations;
  };

  return (
    <div className="subject-analyzer">
      <h2>📝 Subject Line Analysis</h2>
      
      <div className="input-section">
        <label htmlFor="subjectInput">Subject Line:</label>
        <input
          id="subjectInput"
          type="text"
          value={subjectLine}
          onChange={(e) => onSubjectChange(e.target.value)}
          placeholder="Enter your email subject line here..."
          maxLength={200}
        />
      </div>

      <div className="metrics">
        <div className="metric">
          <div className="metric-header">
            <span>📏 Length</span>
            <span className={`status ${lengthStatus.status}`}>{length}/70</span>
          </div>
          <div className="progress-bar">
            <div 
              className={`progress-fill ${lengthStatus.status}`}
              style={{ width: `${Math.min((length / 70) * 100, 100)}%` }}
            ></div>
          </div>
          <p className={`metric-message ${lengthStatus.status}`}>
            {lengthStatus.message}
          </p>
        </div>

        <div className="metrics-grid">
          <div className="metric-item">
            <span className="metric-label">Words</span>
            <span className={`metric-value ${wordCount <= 10 ? 'good' : 'warning'}`}>
              {wordCount}
            </span>
          </div>
          
          <div className="metric-item">
            <span className="metric-label">Has Emoji</span>
            <span className={`metric-value ${hasEmoji ? 'good' : 'neutral'}`}>
              {hasEmoji ? '✅' : '❌'}
            </span>
          </div>
          
          <div className="metric-item">
            <span className="metric-label">Has Numbers</span>
            <span className={`metric-value ${hasNumbers ? 'good' : 'neutral'}`}>
              {hasNumbers ? '✅' : '❌'}
            </span>
          </div>
          
          <div className="metric-item">
            <span className="metric-label">Special Chars</span>
            <span className={`metric-value ${hasSpecialChars ? 'warning' : 'good'}`}>
              {hasSpecialChars ? '⚠️' : '✅'}
            </span>
          </div>
        </div>
      </div>

      <div className="recommendations">
        <h3>💡 Recommendations</h3>
        <ul>
          {getRecommendations().map((rec, index) => (
            <li key={index}>{rec}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SubjectLineAnalyzer;