import React, { useState, useEffect } from 'react';
import './App.css';

const STORAGE_KEY = 'sticky-note-content';

function App() {
  const [content, setContent] = useState('');
  const [lastSaved, setLastSaved] = useState(null);

  // Load content from localStorage on mount
  useEffect(() => {
    const savedContent = localStorage.getItem(STORAGE_KEY);
    if (savedContent) {
      setContent(savedContent);
      setLastSaved(new Date());
    }
  }, []);

  // Auto-save to localStorage whenever content changes
  useEffect(() => {
    if (content !== '') {
      localStorage.setItem(STORAGE_KEY, content);
      setLastSaved(new Date());
    }
  }, [content]);

  const handleChange = (e) => {
    setContent(e.target.value);
  };

  const handleClear = () => {
    setContent('');
    localStorage.removeItem(STORAGE_KEY);
    setLastSaved(null);
  };

  return (
    <div className="app-container">
      <div className="sticky-note">
        <div className="header">
          <h1>📝 Sticky Notes</h1>
          {lastSaved && (
            <span className="last-saved">
              Last saved: {lastSaved.toLocaleTimeString()}
            </span>
          )}
        </div>
        <textarea
          className="note-textarea"
          value={content}
          onChange={handleChange}
          placeholder="Start typing... your notes will be saved automatically!"
          autoFocus
        />
        <div className="footer">
          <button className="clear-button" onClick={handleClear}>
            Clear Notes
          </button>
          <span className="char-count">{content.length} characters</span>
        </div>
      </div>
    </div>
  );
}

export default App;