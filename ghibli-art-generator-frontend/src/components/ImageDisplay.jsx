// src/components/ImageDisplay.js
import React from 'react';
import './ImageDisplay.css';

function ImageDisplay({ imageUrl, isLoading, error }) {
  return (
    <div className="image-display-wrapper">
      {isLoading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Creating your masterpiece...</p>
        </div>
      )}
      {error && (
        <div className="error-container">
          <p>😢 {error}</p>
        </div>
      )}
      {!isLoading && !error && !imageUrl && (
        <div className="placeholder-container">
          <p>Your generated art will appear here ✨</p>
        </div>
      )}
      {imageUrl && (
        <div className="image-container">
          <img src={imageUrl} alt="Generated Ghibli-style art" />
          <a 
            href={imageUrl} 
            download="ghibli-art.png" 
            className="download-button"
          >
            Download Image
          </a>
        </div>
      )}
    </div>
  );
}

export default ImageDisplay;