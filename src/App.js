import React, { useState } from 'react';
import './App.css';

function App() {
  const [open, setOpen] = useState(false);
  const [noPos, setNoPos] = useState({ top: 'auto', left: 'auto' });

  const teleport = () => {
    // Generates a random position within 80% of the screen height/width
    const randomTop = Math.floor(Math.random() * 80) + '%';
    const randomLeft = Math.floor(Math.random() * 80) + '%';
    setNoPos({ top: randomTop, left: randomLeft, position: 'fixed' });
  };

  const handleYes = () => {
    alert("yeyyyy thank you!! i love you so much hihi 🧡");
  };

  return (
    <div className="container">
      <div 
        className={`envelope-wrapper ${open ? 'open' : ''}`} 
        onClick={() => !open && setOpen(true)}
      >
        <div className="envelope">
          <div className="flap"></div>
          <div className="front"></div>
          <div className="card">
            <div className="text">
              <h2>Will you be my Valentine?</h2>
              <div className="btn-group">
                <button className="yes-btn" onClick={handleYes}>Yes</button>
                <button 
                  className="no-btn" 
                  style={noPos} 
                  onMouseEnter={teleport}
                  onClick={teleport}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="hint">{open ? "" : "Click to open your letter"}</p>
    </div>
  );
}

export default App;