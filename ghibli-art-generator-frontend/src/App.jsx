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

  // This function is called by the GeneratorForm
  const handleGenerate = async (formData) => {
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null); // Clear previous image

    try {
      let imageBlob;

      if (formData.mode === 'text') {
        // ---- Text-to-Image Call ----
        // The service matches your GenerateFromTextRequest DTO
        imageBlob = await generateFromText(formData.prompt, formData.style);
      } else {
        // ---- Image-to-Image Call ----
        // We build FormData to match your controller's @RequestParam
        const apiFormData = new FormData();
        apiFormData.append('image', formData.imageFile);
        apiFormData.append('prompt', formData.prompt);
        apiFormData.append('style', formData.style);
        
        imageBlob = await generateFromImage(apiFormData);
      }
      
      // Convert the binary image data (blob) to a URL React can display
      const imageUrl = URL.createObjectURL(imageBlob);
      setGeneratedImage(imageUrl);
      
    } catch (err) {
      console.error(err);
      setError('Failed to generate art. Is the backend running?');
    } finally {
      setIsLoading(false);
    }
  };

  // Clean up the object URL when component unmounts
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
        <h1>🎨 Ghibli Art Generator</h1>
        <p>Create beautiful art in the style of Studio Ghibli</p>
      </header>
      <main className="App-main">
        <div className="generator-container">
          <GeneratorForm onGenerate={handleGenerate} isLoading={isLoading} />
        </div>
        <div className="display-container">
          <ImageDisplay 
            imageUrl={generatedImage} 
            isLoading={isLoading} 
            error={error} 
          />
        </div>
      </main>
    </div>
  );
}

export default App;