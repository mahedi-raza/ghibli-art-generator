// src/api/artService.js
import axios from 'axios';

// This base URL will be proxied to your Spring Boot backend
// (see Part 3 for the proxy setup)
const API_BASE_URL = '/api/v1/art';

/**
 * Generates art from a text prompt.
 * Corresponds to: /api/v1/art/from-text
 */
export const generateFromText = async (prompt, style) => {
  const requestBody = {
    prompt: prompt,
    style: style
  };

  const response = await axios.post(
    `${API_BASE_URL}/from-text`, 
    requestBody, 
    {
      headers: { 'Content-Type': 'application/json' },
      responseType: 'blob' // Tell axios we expect binary data (an image)
    }
  );
  
  return response.data; // This will be the image blob
};

/**
 * Generates art from an initial image and a prompt.
 * Corresponds to: /api/v1/art/from-image
 */
export const generateFromImage = async (formData) => {
  // formData is already in multipart/form-data format
  const response = await axios.post(
    `${API_BASE_URL}/from-image`, 
    formData, 
    {
      headers: { 'Content-Type': 'multipart/form-data' },
      responseType: 'blob' // Also expect an image blob
    }
  );
  
  return response.data;
};