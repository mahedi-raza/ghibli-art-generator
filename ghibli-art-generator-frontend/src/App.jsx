// src/App.js
import React, { useState } from 'react';
import './App.css';
import GeneratorForm from './components/GeneratorForm.jsx';
import ImageDisplay from './components/ImageDisplay.jsx';
import { generateFromText, generateFromImage } from './api/artService.js';

function App() {
  const [generatedImage, setGeneratedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (formData) => {
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      let imageBlob;

      if (formData.mode === 'text') {
        imageBlob = await generateFromText(formData.prompt, formData.style);
      } else {
        const apiFormData = new FormData();
        apiFormData.append('image', formData.imageFile);
        apiFormData.append('prompt', formData.prompt);
        apiFormData.append('style', formData.style);
        
        imageBlob = await generateFromImage(apiFormData);
      }
      
      const imageUrl = URL.createObjectURL(imageBlob);
      setGeneratedImage(imageUrl);
      
    } catch (err) {
      console.error(err);
      setError('Failed to generate art. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    return () => {
      if (generatedImage) {
        URL.revokeObjectURL(generatedImage);
      }
    };
  }, [generatedImage]);

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-content">
          <div className="header-title-container">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
            <h1>Ghibli Art Generator</h1>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
          </div>
          <p>Transform your imagination into stunning Studio Ghibli-inspired artwork</p>
        </div>
      </header>
      
      <main className="App-main">
        <div className="main-grid">
          <div className="generator-container">
            <div className="generator-card">
              <div className="card-header">
                <h2>Create Your Art</h2>
                <p>Customize every detail of your masterpiece</p>
              </div>
              <GeneratorForm onGenerate={handleGenerate} isLoading={isLoading} />
            </div>
          </div>
          
          <div className="display-container">
            <ImageDisplay 
              imageUrl={generatedImage} 
              isLoading={isLoading} 
              error={error} 
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;