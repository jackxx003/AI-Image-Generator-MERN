import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);

  const generateImage = async () => {
    if (!prompt) return alert("Ethavathu type pannunga bro!");
    
    setLoading(true);
    try {
      // Backend (Port 5000) kitta request anuprom
      const response = await axios.post('http://localhost:5000/generate-image', { prompt });
      
      // Backend thara Base64 URL-a image state-la save panrom
      setImage(response.data.url);
    } catch (error) {
      console.error("Error generating image:", error);
      alert("Something went wrong! Backend run aagutha nu paarunga.");
    }
    setLoading(false);
  };

  return (
    <div className="App">
      <h1>AI Image Generator (Hugging Face)</h1>
      
      <div className="input-container">
        <input 
          type="text" 
          placeholder="Enter your imagination..." 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button onClick={generateImage} disabled={loading}>
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </div>

      <div className="image-container">
        {image ? (
          <img src={image} alt="AI Generated" style={{ width: '500px', marginTop: '20px', borderRadius: '10px' }} />
        ) : (
          !loading && <p>Type something and click Generate!</p>
        )}
        {loading && <div className="loader">AI is thinking... 🧠</div>}
      </div>
    </div>
  );
}

export default App;