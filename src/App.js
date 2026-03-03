import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import Header from './components/Header';
import { sendMessage } from './services/api';

function App() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! 👋 I can help you search for products, check orders, and answer questions about our inventory. What would you like to know?',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (userMessage) => {
    if (!userMessage.trim()) return;

    const userMsg = {
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await sendMessage(userMessage);
      
      console.log('API Response:', response);
      
      // Extract response content - handle different response formats
      let responseText = '';
      let toolCalls = null;
      
      if (typeof response === 'string') {
        responseText = response;
      } else if (response.response) {
        responseText = response.response;
        toolCalls = response.toolCalls;
      } else if (response.message) {
        responseText = response.message;
        toolCalls = response.toolCalls;
      } else if (response.content) {
        responseText = response.content;
        toolCalls = response.toolCalls;
      } else if (response.data) {
        // Check if data is an array or object (structured data)
        if (Array.isArray(response.data) || typeof response.data === 'object') {
          // Pass structured data as JSON string for ChatMessage to parse
          responseText = JSON.stringify(response.data);
          toolCalls = response.toolCalls;
        } else if (typeof response.data === 'string') {
          responseText = response.data;
        } else {
          responseText = response.data.response || response.data.message || JSON.stringify(response.data);
        }
        toolCalls = response.data.toolCalls || toolCalls;
      } else {
        // Check if response itself is structured data
        if (Array.isArray(response)) {
          responseText = JSON.stringify(response);
        } else {
          responseText = JSON.stringify(response);
        }
      }

      const aiMsg = {
        role: 'assistant',
        content: responseText || 'I received your message but had trouble formatting the response.',
        timestamp: new Date(),
        toolCalls: toolCalls
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error('Error sending message:', err);
      setError('Failed to get response. Please try again.');
      
      const errorMsg = {
        role: 'assistant',
        content: `❌ Sorry, I encountered an error: ${err.message}\n\nPlease make sure the backend is running on http://localhost:8080`,
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: '✨ Chat cleared! How can I help you today?',
        timestamp: new Date()
      }
    ]);
    setError(null);
  };

  return (
    <div className="App">
      <Header onClear={handleClearChat} />
      
      <div className="chat-container">
        <div className="messages-container">
          {messages.map((message, index) => (
            <ChatMessage 
              key={index} 
              message={message}
            />
          ))}
          
          {isLoading && (
            <div className="loading-indicator">
              <div className="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="loading-text">AI is thinking...</span>
            </div>
          )}
          
          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <ChatInput 
          onSendMessage={handleSendMessage}
          disabled={isLoading}
        />
      </div>
    </div>
  );
}

export default App;
