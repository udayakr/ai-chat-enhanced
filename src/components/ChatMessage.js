import React from 'react';
import './ChatMessage.css';

function ChatMessage({ message }) {
  const { role, content, timestamp, toolCalls, isError } = message;
  const isUser = role === 'user';

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Parse JSON content if it exists
  const parseContent = (text) => {
    if (!text) return null;

    // Try to detect if content contains JSON
    try {
      // Check if it's a JSON array or object
      if (text.trim().startsWith('[') || text.trim().startsWith('{')) {
        const parsed = JSON.parse(text);
        return { type: 'json', data: parsed };
      }
    } catch (e) {
      // Not JSON, continue
    }

    // Check for product listings in text
    if (text.includes('Product:') || text.includes('Price:') || text.includes('Stock:')) {
      return { type: 'product-list', data: text };
    }

    // Check for order information
    if (text.includes('Order ID:') || text.includes('Customer:') || text.includes('Status:')) {
      return { type: 'order-info', data: text };
    }

    // Regular text
    return { type: 'text', data: text };
  };

  const parsedContent = parseContent(content);

  // Render product card
  const renderProduct = (product, index) => (
    <div key={index} className="product-card">
      <div className="product-header">
        <span className="product-icon">📦</span>
        <h3 className="product-name">{product.name || 'Product'}</h3>
      </div>
      <div className="product-details">
        {product.description && (
          <p className="product-description">{product.description}</p>
        )}
        <div className="product-info-grid">
          {product.price !== undefined && (
            <div className="info-item price">
              <span className="label">💰 Price:</span>
              <span className="value">${parseFloat(product.price).toFixed(2)}</span>
            </div>
          )}
          {product.category && (
            <div className="info-item">
              <span className="label">🏷️ Category:</span>
              <span className="value">{product.category}</span>
            </div>
          )}
          {product.brand && (
            <div className="info-item">
              <span className="label">🏢 Brand:</span>
              <span className="value">{product.brand}</span>
            </div>
          )}
          {product.stockQuantity !== undefined && (
            <div className="info-item stock">
              <span className="label">📊 Stock:</span>
              <span className={`value ${product.stockQuantity > 0 ? 'in-stock' : 'out-stock'}`}>
                {product.stockQuantity > 0 ? `${product.stockQuantity} units` : 'Out of Stock'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Render order card
  const renderOrder = (order, index) => (
    <div key={index} className="order-card">
      <div className="order-header">
        <span className="order-icon">📋</span>
        <div className="order-title">
          <h3>Order #{order.id || index + 1}</h3>
          <span className={`order-status status-${(order.status || 'pending').toLowerCase()}`}>
            {order.status || 'PENDING'}
          </span>
        </div>
      </div>
      <div className="order-details">
        {order.customerName && (
          <div className="detail-row">
            <span className="label">👤 Customer:</span>
            <span className="value">{order.customerName}</span>
          </div>
        )}
        {order.customerEmail && (
          <div className="detail-row">
            <span className="label">📧 Email:</span>
            <span className="value">{order.customerEmail}</span>
          </div>
        )}
        {order.product && (
          <div className="detail-row">
            <span className="label">📦 Product:</span>
            <span className="value">{order.product.name || order.product}</span>
          </div>
        )}
        {order.quantity !== undefined && (
          <div className="detail-row">
            <span className="label">🔢 Quantity:</span>
            <span className="value">{order.quantity}</span>
          </div>
        )}
        {order.totalAmount !== undefined && (
          <div className="detail-row total">
            <span className="label">💵 Total:</span>
            <span className="value">${parseFloat(order.totalAmount).toFixed(2)}</span>
          </div>
        )}
        {order.orderDate && (
          <div className="detail-row">
            <span className="label">📅 Date:</span>
            <span className="value">{new Date(order.orderDate).toLocaleDateString()}</span>
          </div>
        )}
      </div>
    </div>
  );

  // Render formatted content based on type
  const renderFormattedContent = () => {
    if (!parsedContent) return <p className="empty-content">No content</p>;

    switch (parsedContent.type) {
      case 'json':
        const data = parsedContent.data;
        
        // Check if it's an array of products
        if (Array.isArray(data)) {
          // Check if first item looks like a product
          if (data[0]?.name && data[0]?.price !== undefined) {
            return (
              <div className="formatted-content">
                <div className="content-header">
                  <span className="header-icon">📦</span>
                  <h3>Products ({data.length})</h3>
                </div>
                <div className="products-grid">
                  {data.map((product, index) => renderProduct(product, index))}
                </div>
              </div>
            );
          }
          // Check if first item looks like an order
          else if (data[0]?.customerName || data[0]?.orderDate) {
            return (
              <div className="formatted-content">
                <div className="content-header">
                  <span className="header-icon">📋</span>
                  <h3>Orders ({data.length})</h3>
                </div>
                <div className="orders-list">
                  {data.map((order, index) => renderOrder(order, index))}
                </div>
              </div>
            );
          }
        }
        // Single product
        else if (data.name && data.price !== undefined) {
          return (
            <div className="formatted-content">
              <div className="content-header">
                <span className="header-icon">📦</span>
                <h3>Product Details</h3>
              </div>
              {renderProduct(data, 0)}
            </div>
          );
        }
        // Single order
        else if (data.customerName || data.orderDate) {
          return (
            <div className="formatted-content">
              <div className="content-header">
                <span className="header-icon">📋</span>
                <h3>Order Details</h3>
              </div>
              {renderOrder(data, 0)}
            </div>
          );
        }
        
        // Fallback for other JSON (make it pretty)
        return (
          <div className="formatted-content">
            <div className="json-display">
              <pre>{JSON.stringify(data, null, 2)}</pre>
            </div>
          </div>
        );

      case 'product-list':
      case 'order-info':
      case 'text':
      default:
        // Regular text with line breaks
        return (
          <div className="text-content">
            {parsedContent.data.split('\n').map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        );
    }
  };

  return (
    <div className={`message ${isUser ? 'user-message' : 'assistant-message'} ${isError ? 'error' : ''}`}>
      <div className="message-content">
        <div className="message-header">
          <div className="message-avatar">
            {isUser ? '👤' : '🤖'}
          </div>
          <div className="message-info">
            <span className="message-sender">
              {isUser ? 'You' : 'AI Assistant'}
            </span>
            <span className="message-time">
              {formatTime(timestamp)}
            </span>
          </div>
        </div>
        
        <div className="message-body">
          {renderFormattedContent()}
        </div>

        {toolCalls && toolCalls.length > 0 && (
          <div className="tool-calls">
            <div className="tool-calls-header">
              <span className="tool-icon">🔧</span>
              <span>Database Queries Used</span>
            </div>
            {toolCalls.map((tool, index) => (
              <div key={index} className="tool-call">
                <div className="tool-name">
                  <span className="tool-dot"></span>
                  {tool.name || 'Unknown Tool'}
                </div>
                {tool.arguments && Object.keys(tool.arguments).length > 0 && (
                  <div className="tool-arguments">
                    {Object.entries(tool.arguments).map(([key, value]) => (
                      <div key={key} className="arg-item">
                        <span className="arg-key">{key}:</span>
                        <span className="arg-value">{JSON.stringify(value)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatMessage;
