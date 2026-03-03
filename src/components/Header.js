import React from 'react';
import './Header.css';

function Header({ onClear }) {
  return (
    <header className="chat-header">
      <div className="header-content">
        <div className="header-left">
          <div className="app-icon">🤖</div>
          <div className="app-info">
            <h1 className="app-title">AI Chat Assistant</h1>
            <p className="app-subtitle">Powered by Claude AI with Tool Calling</p>
          </div>
        </div>
        
        <div className="header-right">
          <button 
            className="clear-button"
            onClick={onClear}
            title="Clear chat history"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              width="20"
              height="20"
            >
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
            Clear Chat
          </button>
          
          <div className="status-indicator">
            <span className="status-dot"></span>
            <span className="status-text">Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
