import React, { useState, useRef, useEffect } from 'react';
import './ChatInput.css';

function ChatInput({ onSendMessage, disabled }) {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const quickQuestions = [
    { icon: '📦', text: "Show all products", color: '#667eea' },
    { icon: '💻', text: "Laptops under $1500", color: '#4facfe' },
    { icon: '📱', text: "Show smartphones", color: '#f093fb' },
    { icon: '📋', text: "Recent orders", color: '#43e97b' }
  ];

  const handleQuickQuestion = (question) => {
    if (!disabled) {
      onSendMessage(question);
    }
  };

  return (
    <div className="chat-input-container">
      <div className="quick-questions">
        {quickQuestions.map((question, index) => (
          <button
            key={index}
            className="quick-question-btn"
            onClick={() => handleQuickQuestion(question.text)}
            disabled={disabled}
            style={{ '--btn-color': question.color }}
          >
            <span className="btn-icon">{question.icon}</span>
            <span className="btn-text">{question.text}</span>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="input-form">
        <div className="input-wrapper">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about products, orders, or anything else... 💬"
            disabled={disabled}
            rows="1"
            className="message-input"
          />
          <button
            type="submit"
            disabled={disabled || !message.trim()}
            className="send-button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              width="20"
              height="20"
            >
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChatInput;
