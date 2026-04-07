import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import "./App.css";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);

  useEffect(() => {
    if (showSurprise) {
      confetti({ particleCount: 200, spread: 120 });
    }
  }, [showSurprise]);

  useEffect(() => {
    const audio = new Audio("/song.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audio.play().catch(() => {});
  }, []);

  if (!entered) {
    return (
      <div className="entry">
        <h1 className="title">💖 Enter the Surprise 💖</h1>
        <button className="enter-btn" onClick={() => setEntered(true)}>
          Enter
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <motion.h1
        className="title"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🎂 Happy Birthday Sister 🎂
      </motion.h1>

      <motion.button
        className="surprise-btn"
        whileHover={{ scale: 1.05 }}
        onClick={() => setShowSurprise(true)}
      >
        🎁 Click for Surprise
      </motion.button>

      {showSurprise && (
        <motion.div className="surprise" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="message">You are the best sister ever ❤️</p>
          <div className="gallery">
            <img className="photo" src="/photo1.jpg" alt="photo1" loading="lazy" />
            <img className="photo" src="/photo2.jpg" alt="photo2" loading="lazy" />
            <img className="photo" src="/photo3.jpg" alt="photo3" loading="lazy" />
            <img className="photo" src="/photo4.jpg" alt="photo4" loading="lazy" />
          </div>
        </motion.div>
      )}
    </div>
  );
}
