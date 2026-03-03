import axios from 'axios';

// API base URL - uses proxy from package.json in development
const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

/**
 * Send a message to the AI chat API
 * @param {string} message - User message
 * @returns {Promise<Object>} - AI response
 */
export const sendMessage = async (message) => {
  try {
    console.log('Sending message to API:', message);
    console.log('API URL:', `${API_BASE_URL}/chat`);
    
    const response = await axios.post(`${API_BASE_URL}/chat`, {
      message: message
    }, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 30000 // 30 seconds timeout
    });

    console.log('Raw API response:', response);
    console.log('Response data:', response.data);
    
    return response.data;
  } catch (error) {
    console.error('API Error details:', {
      message: error.message,
      response: error.response,
      request: error.request
    });
    
    if (error.response) {
      // Server responded with error
      console.error('Server error response:', error.response.data);
      throw new Error(error.response.data.message || `Server error: ${error.response.status}`);
    } else if (error.request) {
      // Request made but no response
      console.error('No response from server. Request:', error.request);
      throw new Error('No response from server. Please check if the backend is running on http://localhost:8080');
    } else {
      // Error setting up request
      throw new Error('Failed to send message: ' + error.message);
    }
  }
};

/**
 * Get all products from the database
 * @returns {Promise<Array>} - List of products
 */
export const getProducts = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products`);
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

/**
 * Get all orders from the database
 * @returns {Promise<Array>} - List of orders
 */
export const getOrders = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/orders`);
    return response.data;
  } catch (error) {
    console.error('Error fetching orders:', error);
    throw error;
  }
};

/**
 * Check API health
 * @returns {Promise<Object>} - Health status
 */
export const checkHealth = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/health`);
    return response.data;
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
};

export default {
  sendMessage,
  getProducts,
  getOrders,
  checkHealth
};
