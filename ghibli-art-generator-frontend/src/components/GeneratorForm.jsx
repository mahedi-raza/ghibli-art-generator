// src/components/GeneratorForm.js
import React, { useState } from 'react';
import './GeneratorForm.css';

const stylePresets = [
  { value: 'anime', label: 'Anime', emoji: '🎨' },
  { value: 'photographic', label: 'Photographic', emoji: '📸' },
  { value: 'digital-art', label: 'Digital Art', emoji: '🖼️' },
  { value: 'comic-book', label: 'Comic Book', emoji: '📚' },
  { value: 'fantasy-art', label: 'Fantasy Art', emoji: '🧚' },
  { value: 'cinematic', label: 'Cinematic', emoji: '🎬' },
  { value: '3d-model', label: '3D Model', emoji: '🎭' },
  { value: 'pixel-art', label: 'Pixel Art', emoji: '👾' },
  { value: 'origami', label: 'Origami', emoji: '🦢' },
];

// SVG Icons as components
const SparklesIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
    <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
  </svg>
);

const ImageIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
  </svg>
);

const WandIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 4V2"></path>
    <path d="M15 16v-2"></path>
    <path d="M8 9h2"></path>
    <path d="M20 9h2"></path>
    <path d="M17.8 11.8 19 13"></path>
    <path d="M15 9h0"></path>
    <path d="M17.8 6.2 19 5"></path>
    <path d="m3 21 9-9"></path>
    <path d="M12.2 6.2 11 5"></path>
  </svg>
);

const LoaderIcon = () => (
  <svg className="button-icon spinning" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="2" x2="12" y2="6"></line>
    <line x1="12" y1="18" x2="12" y2="22"></line>
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
    <line x1="2" y1="12" x2="6" y2="12"></line>
    <line x1="18" y1="12" x2="22" y2="12"></line>
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
  </svg>
);

function GeneratorForm({ onGenerate, isLoading }) {
  const [mode, setMode] = useState('text');
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('anime');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };
  
  const handleModeChange = (newMode) => {
    setMode(newMode);
    if (newMode === 'text') {
      setImageFile(null);
      setImagePreview(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (mode === 'image' && !imageFile) {
      alert('Please upload an image for Image-to-Image mode.');
      return;
    }

    onGenerate({
      mode,
      prompt,
      style,
      imageFile
    });
  };

  return (
    <form className="generator-form" onSubmit={handleSubmit}>
      {/* Mode Switcher */}
      <div className="mode-switcher">
        <div className="mode-buttons">
          <button
            type="button"
            className={`mode-button ${mode === 'text' ? 'active' : ''}`}
            onClick={() => handleModeChange('text')}
          >
            <SparklesIcon />
            Text-to-Image
          </button>
          <button
            type="button"
            className={`mode-button ${mode === 'image' ? 'active' : ''}`}
            onClick={() => handleModeChange('image')}
          >
            <ImageIcon />
            Image-to-Image
          </button>
        </div>
      </div>

      {/* Image Upload */}
      {mode === 'image' && (
        <div className="form-group animate-fadeIn">
          <label htmlFor="image-upload">Upload Image</label>
          <div className="file-upload-wrapper">
            <input
              type="file"
              id="image-upload"
              className="file-upload-input"
              accept="image/png, image/jpeg"
              onChange={handleFileChange}
              required={mode === 'image'}
            />
            <label htmlFor="image-upload" className="file-upload-label">
              <ImageIcon className="file-upload-icon" />
              <span className="file-upload-text">
                {imageFile ? imageFile.name : 'Choose an image'}
              </span>
            </label>
          </div>
          {imagePreview && (
            <div className="image-preview">
              <img src={imagePreview} alt="Upload preview" />
            </div>
          )}
        </div>
      )}

      {/* Prompt Input */}
      <div className="form-group">
        <label htmlFor="prompt">Describe Your Vision</label>
        <textarea
          id="prompt"
          className="form-textarea"
          rows="4"
          placeholder="e.g., A girl reading a book under a large, magical tree with glowing leaves..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          required
        />
      </div>

      {/* Style Selector */}
      <div className="form-group">
        <label htmlFor="style">Artistic Style</label>
        <select
          id="style"
          className="form-select"
          value={style}
          onChange={(e) => setStyle(e.target.value)}
        >
          {stylePresets.map((preset) => (
            <option key={preset.value} value={preset.value}>
              {preset.emoji} {preset.label}
            </option>
          ))}
        </select>
      </div>

      {/* Generate Button */}
      <button type="submit" className="generate-button" disabled={isLoading}>
        <span className="button-content">
          {isLoading ? (
            <>
              <LoaderIcon />
              Creating Magic...
            </>
          ) : (
            <>
              <WandIcon />
              Generate Artwork
            </>
          )}
        </span>
      </button>
    </form>
  );
}

export default GeneratorForm;