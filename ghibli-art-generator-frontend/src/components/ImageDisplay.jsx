// src/components/ImageDisplay.js
import React from 'react';
import './ImageDisplay.css';

// SVG Icons as components
const SparklesIcon = ({ size = 48 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
    <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
  </svg>
);

const DownloadIcon = () => (
  <svg
    className="download-icon"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

function ImageDisplay({ imageUrl, isLoading, error }) {
  return (
    <div className="image-display-wrapper">
      <div className="display-content">

        {/* Loading State */}
        {isLoading && (
          <div className="loading-container">
            <div className="loading-spinner-wrapper">
              <div className="loading-spinner"></div>
              <div className="loading-spinner-icon">
                <SparklesIcon size={32} />
              </div>
            </div>
            <div className="loading-text-container">
              <p className="loading-title">Crafting Your Masterpiece</p>
              <p className="loading-subtitle">This might take a moment...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error-container">
            <div className="error-icon-wrapper">
              <span>😢</span>
            </div>
            <p className="error-text">{error}</p>
          </div>
        )}

        {/* Placeholder (No image yet) */}
        {!isLoading && !error && !imageUrl && (
          <div className="placeholder-container">
            <div className="placeholder-icon-wrapper">
              <SparklesIcon size={48} />
            </div>
            <div className="placeholder-text-container">
              <p className="placeholder-title">Ready to Create</p>
              <p className="placeholder-subtitle">Your magical artwork will appear here</p>
            </div>
          </div>
        )}

        {/* Image Display */}
        {imageUrl && (
          <div className="image-container">
            <div className="image-wrapper">
              <img src={imageUrl} alt="Generated Ghibli-style art" />
              <div className="image-overlay"></div>
            </div>
            <a
              href={imageUrl}
              download="ghibli-masterpiece.png"
              className="download-button"
            >
              <DownloadIcon />
              Download Artwork
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageDisplay;
