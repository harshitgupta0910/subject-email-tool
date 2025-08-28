import React, { useState, useEffect } from 'react';
import SubjectLineAnalyzer from './components/SubjectLineAnalyzer';
import EmailPreview from './components/EmailPreview';
import SpamScoreAnalyzer from './components/SpamScoreAnalyzer';
import RecentHistory from './components/RecentHistory';
import './App.css';

function App() {
  const [subjectLine, setSubjectLine] = useState('');
  const [fromLine, setFromLine] = useState('Your Company <noreply@yourcompany.com>');
  const [emailContent, setEmailContent] = useState('This is a sample email content. Replace this with your actual email content.');
  const [history, setHistory] = useState([]);

  // Load history from localStorage on component mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('subjectLineHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Save to history when subject line is analyzed
  const saveToHistory = (subject) => {
    if (subject.trim() && !history.includes(subject)) {
      const newHistory = [subject, ...history.slice(0, 9)]; // Keep last 10
      setHistory(newHistory);
      localStorage.setItem('subjectLineHistory', JSON.stringify(newHistory));
    }
  };

  const handleSubjectChange = (value) => {
    setSubjectLine(value);
    if (value.trim()) {
      saveToHistory(value);
    }
  };

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1>📧 Subject Line & Email Tester</h1>
          <p>Optimize your email campaigns with real-time analysis</p>
        </header>

        <div className="main-content">
          <div className="left-panel">
            <SubjectLineAnalyzer 
              subjectLine={subjectLine}
              onSubjectChange={handleSubjectChange}
            />
            
            <div className="from-line-section">
              <label htmlFor="fromLine">From Line:</label>
              <input
                id="fromLine"
                type="text"
                value={fromLine}
                onChange={(e) => setFromLine(e.target.value)}
                placeholder="Your Company <email@company.com>"
              />
            </div>

            <SpamScoreAnalyzer 
              subjectLine={subjectLine}
              fromLine={fromLine}
            />

            <RecentHistory 
              history={history}
              onSelectHistory={setSubjectLine}
            />
          </div>

          <div className="right-panel">
            <EmailPreview 
              subjectLine={subjectLine}
              fromLine={fromLine}
              emailContent={emailContent}
            />
            
            <div className="email-content-section">
              <label htmlFor="emailContent">Email Content Preview:</label>
              <textarea
                id="emailContent"
                value={emailContent}
                onChange={(e) => setEmailContent(e.target.value)}
                placeholder="Enter your email content here..."
                rows={6}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
