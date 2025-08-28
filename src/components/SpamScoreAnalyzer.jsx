import React from 'react';
import './SpamScoreAnalyzer.css';

const SpamScoreAnalyzer = ({ subjectLine, fromLine }) => {
  // Calculate spam score based on common indicators
  const calculateSpamScore = () => {
    let score = 0;
    const factors = [];

    if (!subjectLine.trim()) return { score: 0, factors: ['No subject line to analyze'] };

    const subject = subjectLine.toLowerCase();
    const from = fromLine.toLowerCase();

    // High-risk words and phrases
    const spamWords = [
      'free', 'win', 'winner', 'urgent', 'act now', 'limited time', 'offer expires',
      'click here', 'buy now', 'order now', 'cash', 'money', 'earn', 'income',
      'guaranteed', 'promise', 'amazing', 'incredible', 'unbelievable',
      'congratulations', 'selected', 'chosen', 'exclusive', 'special offer'
    ];

    // Check for spam words
    const foundSpamWords = spamWords.filter(word => subject.includes(word));
    if (foundSpamWords.length > 0) {
      score += foundSpamWords.length * 15;
      factors.push(`Contains spam words: ${foundSpamWords.join(', ')}`);
    }

    // Excessive capitalization
    const capsCount = (subjectLine.match(/[A-Z]/g) || []).length;
    const capsPercentage = (capsCount / subjectLine.length) * 100;
    if (capsPercentage > 30) {
      score += 20;
      factors.push('Excessive capitalization (>30%)');
    }

    // Excessive punctuation
    const exclamationCount = (subjectLine.match(/!/g) || []).length;
    if (exclamationCount > 2) {
      score += 15;
      factors.push(`Too many exclamation marks (${exclamationCount})`);
    }

    // Multiple question marks
    const questionCount = (subjectLine.match(/\?/g) || []).length;
    if (questionCount > 1) {
      score += 10;
      factors.push(`Multiple question marks (${questionCount})`);
    }

    // Suspicious symbols
    const suspiciousSymbols = /[$€£¥₹@#%*]/g;
    const symbolMatches = subjectLine.match(suspiciousSymbols);
    if (symbolMatches && symbolMatches.length > 2) {
      score += 10;
      factors.push('Contains suspicious symbols');
    }

    // Numbers in subject (can be spammy if excessive)
    const numberMatches = subjectLine.match(/\d/g);
    if (numberMatches && numberMatches.length > 5) {
      score += 10;
      factors.push('Excessive numbers');
    }

    // From line analysis
    if (!from.includes('@') || !from.includes('.')) {
      score += 25;
      factors.push('Invalid from line format');
    }

    // Generic from addresses
    const genericDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];
    const hasGenericDomain = genericDomains.some(domain => from.includes(domain));
    if (hasGenericDomain && from.includes('noreply')) {
      score += 5;
      factors.push('Generic noreply address');
    }

    // Length extremes
    if (subjectLine.length > 100) {
      score += 15;
      factors.push('Subject line too long');
    }

    // All caps words
    const allCapsWords = subjectLine.split(' ').filter(word => 
      word.length > 2 && word === word.toUpperCase() && /[A-Z]/.test(word)
    );
    if (allCapsWords.length > 0) {
      score += allCapsWords.length * 5;
      factors.push(`All-caps words: ${allCapsWords.join(', ')}`);
    }

    // Positive factors (reduce score)
    if (subject.includes('newsletter') || subject.includes('update')) {
      score = Math.max(0, score - 10);
      factors.push('✓ Contains legitimate newsletter terms');
    }

    if (subjectLine.length >= 20 && subjectLine.length <= 50) {
      score = Math.max(0, score - 5);
      factors.push('✓ Good subject line length');
    }

    if (factors.length === 0 || factors.every(f => f.startsWith('✓'))) {
      factors.push('✓ No spam indicators found');
    }

    return { score: Math.min(100, score), factors };
  };

  const { score, factors } = calculateSpamScore();

  const getScoreStatus = () => {
    if (score === 0) return { status: 'excellent', label: 'Excellent', color: '#22c55e' };
    if (score <= 20) return { status: 'good', label: 'Low Risk', color: '#84cc16' };
    if (score <= 40) return { status: 'warning', label: 'Medium Risk', color: '#f59e0b' };
    if (score <= 70) return { status: 'poor', label: 'High Risk', color: '#f97316' };
    return { status: 'danger', label: 'Very High Risk', color: '#ef4444' };
  };

  const scoreStatus = getScoreStatus();

  return (
    <div className="spam-analyzer">
      <h2>🛡️ Spam Score Analysis</h2>
      
      <div className="spam-score">
        <div className="score-circle">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="10"
            />
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={scoreStatus.color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${(score / 100) * 314.16} 314.16`}
              transform="rotate(-90 60 60)"
              style={{ transition: 'stroke-dasharray 0.5s ease' }}
            />
          </svg>
          <div className="score-text">
            <div className="score-number">{score}</div>
            <div className="score-label">{scoreStatus.label}</div>
          </div>
        </div>
        
        <div className="score-description">
          <h3>Score: {score}/100</h3>
          <p className={`score-message ${scoreStatus.status}`}>
            {score === 0 && 'Perfect! No spam indicators detected.'}
            {score > 0 && score <= 20 && 'Looks good! Low chance of being marked as spam.'}
            {score > 20 && score <= 40 && 'Some concerns. Consider revising to improve deliverability.'}
            {score > 40 && score <= 70 && 'High risk. This email may be filtered as spam.'}
            {score > 70 && 'Very risky! This email will likely be marked as spam.'}
          </p>
        </div>
      </div>

      <div className="spam-factors">
        <h3>🔍 Analysis Details</h3>
        <ul>
          {factors.map((factor, index) => (
            <li 
              key={index} 
              className={factor.startsWith('✓') ? 'positive' : 'negative'}
            >
              {factor}
            </li>
          ))}
        </ul>
      </div>

      <div className="tips">
        <h3>📋 Best Practices</h3>
        <ul>
          <li>Keep subject lines between 20-50 characters</li>
          <li>Avoid excessive punctuation and ALL CAPS</li>
          <li>Use personalization when possible</li>
          <li>Test different variations</li>
          <li>Avoid spam trigger words</li>
          <li>Use a professional from address</li>
        </ul>
      </div>
    </div>
  );
};

export default SpamScoreAnalyzer;