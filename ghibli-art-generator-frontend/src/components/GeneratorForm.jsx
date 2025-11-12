// src/components/GeneratorForm.js
import React, { useState } from 'react';
import './GeneratorForm.css';

// Common style presets for Stability AI
const stylePresets = [
  { value: 'anime', label: 'Anime' },
  { value: 'photographic', label: 'Photographic' },
  { value: 'digital-art', label: 'Digital Art' },
  { value: 'comic-book', label: 'Comic Book' },
  { value: 'fantasy-art', label: 'Fantasy Art' },
  { value: 'cinematic', label: 'Cinematic' },
  { value: '3d-model', label: '3D Model' },
  { value: 'pixel-art', label: 'Pixel Art' },
  { value: 'origami', label: 'Origami' },
];

function GeneratorForm({ onGenerate, isLoading }) {
  const [mode, setMode] = useState('text'); // 'text' or 'image'
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('anime'); // Default to anime
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create a local preview
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };
  
  const handleModeChange = (newMode) => {
    setMode(newMode);
    // Clear image when switching away from image-to-image
    if (newMode === 'text') {
      setImageFile(null);
      setImagePreview(null);
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (mode === 'image' && !imageFile) {
      alert('Please upload an image for Image-to-Image mode.');
      return;
    }

    // Pass all data up to App.js
    onGenerate({
      mode,
      prompt,
      style,
      imageFile // This is null in 'text' mode, App.js handles it
    });
  };

  return (
    <form className="generator-form" onSubmit={handleSubmit}>
      <div className="mode-switcher">
        <button
          type="button"
          className={mode === 'text' ? 'active' : ''}
          onClick={() => handleModeChange('text')}
        >
          Text-to-Image
        </button>
        <button
          type="button"
          className={mode === 'image' ? 'active' : ''}
          onClick={() => handleModeChange('image')}
        >
          Image-to-Image
        </button>
      </div>

      {mode === 'image' && (
        <div className="form-group">
          <label htmlFor="image-upload">Upload Image</label>
          <input
            type="file"
            id="image-upload"
            accept="image/png, image/jpeg"
            onChange={handleFileChange}
            required={mode === 'image'}
          />
          {imagePreview && (
            <div className="image-preview">
              <img src={imagePreview} alt="Upload preview" />
            </div>
          )}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="prompt">Prompt</label>
        <textarea
          id="prompt"
          rows="5"
          placeholder="e.g., A girl reading a book under a large, magical tree"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="style">Style Preset</label>
        <select
          id="style"
          value={style}
          onChange={(e) => setStyle(e.target.value)}
        >
          {stylePresets.map((preset) => (
            <option key={preset.value} value={preset.value}>
              {preset.label}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="generate-button" disabled={isLoading}>
        {isLoading ? 'Generating...' : '✨ Generate Art'}
      </button>
    </form>
  );
}

export default GeneratorForm;