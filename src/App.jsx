import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import "./App.css";

import photo1 from "./assets/photo1.jpeg";
import photo2 from "./assets/photo2.jpeg";
import photo3 from "./assets/photo3.jpeg";
import photo4 from "./assets/photo4.jpeg";
import { motion } from "framer-motion";

const photos = [photo1, photo2, photo3, photo4];

export default function App() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState("");
  const [text, setText] = useState("");
  const [imgIndex, setImgIndex] = useState(0);
  const [selectedImg, setSelectedImg] = useState(null);
  const [pos, setPos] = useState({x: 0, y: 0});
  const [cakeCut, setCakeCut] = useState(false);

  const message =
    "From fighting over silly things… to being my biggest support… You are my forever favorite ❤️";

  // 🎵 MUSIC CONTROL
  useEffect(() => {
    if (step > 0) {
      const audio = new Audio("/song.mp3");
      audio.loop = true;
      audio.volume = 0.4;
      audio.play().catch(() => {});
    }
  }, [step]);

  // 💌 REAL TYPING EFFECT
  useEffect(() => {
    if (step === 3) {
      let i = 0;
      const interval = setInterval(() => {
        setText(message.slice(0, i));
        i++;
        if (i > message.length) clearInterval(interval);
      }, 40);
      return () => clearInterval(interval);
    }
  }, [step]);

  // 📸 SLIDESHOW
  useEffect(() => {
    if (step === 2) {
      const interval = setInterval(() => {
        setImgIndex((prev) => (prev + 1) % photos.length);
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [step]);

  if (step === 0) {
    return (
      <div className="entry">
        <h1>🎂 Happy Birthday Chinni pillaaaaa 🐻 🎂</h1>

        <div style={{ position: "relative", display: "flex", justifyContent: "center",transform:`translate(${pos.x}px, ${pos.y}px)`, transition: "transform 0.3s ease" }}>
          
          {/* Cake */}
          <div
            className="cake"
            onClick={() => {
              if(!cakeCut) {
                setCakeCut(true);

                const audio = new Audio("/Butter Bts 128 Kbps.mp3");
                audio.loop = true;
                audio.volume=0.9;
                audio.play();

                setTimeout(() => {
                  setStep(1);
                }, 2000);
              }
            }}
          >
            🎂
          </div>

          {/* Slice */}
          {cakeCut && (
            <motion.div
              className="slice"
              initial={{ x: 0, opacity: 0 }}
              animate={{ x: 120, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              🍰
            </motion.div>
          )}

        </div>

        <p>Click on cake to cut the cake 🎉</p>
      </div>
    );
  }

  // 🧠 STEP 1 → QUIZ
  if (step === 1) {
    return (
      <div className="scene">
        <h2>Answer this to unlock 💖</h2>
        <p>What do I call you?</p>

        <input
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type answer..."
        />

        <button
          onClick={() => {
            if (answer.toLowerCase().includes("chinni")) {
              setStep(2);
            } else {
              alert("Wrong answer 😜 Try again!");
            }
          }}
        >
          Unlock 🔓
        </button>
      </div>
    );
  }

  // 💖 STEP 2 → FAVORITE PERSON QUESTION
  if (step === 2) {
    return (
      <div className="scene">
        <h2>Who is your favorite person in the world? 😌</h2>

        <div style={{ position: "relative", marginTop: "30px", height: "120px" }}>
          
          {/* Correct Button */}
          <button onClick={() => setStep(3)}>
            It's my brother 😎
          </button>

          {/* Naughty Moving Button */}
          <button
            style={{
              position: "absolute",
              transform: `translate(${pos.x}px, ${pos.y}px)`,
              transition: "transform 0.3s ease"
            }}
            onMouseEnter={() => {
              const randomX = Math.random() * 200 - 100;
              const randomY = Math.random() * 200 - 100;
              setPos({ x: randomX, y: randomY });
            }} 
            onClick={() => alert("Nice try😂")}
          >
            It's someone else 😶
          </button>

        </div>
      </div>
    );
  }

  // 💌 STEP 2 → TYPING MESSAGE
  if (step === 3) {
    return (
      <div className="scene">
        <h1>Hey Chinni pillaaa 💖</h1>
        <p className="typing-real">{text}</p>
        <button onClick={() => setStep(4)}>Next ➡️</button>
      </div>
    );
  }

  // 📸 STEP 3 → GALLERY + FULLSCREEN
  if (step === 4) {
    return (
      <div className="scene">
        <h1>Our Memories 📸</h1>

        <div className="gallery">
          {photos.map((img, i) => (
            <img
              key={i}
              src={img}
              onClick={() => setSelectedImg(img)}
            />
          ))}
        </div>

        {selectedImg && (
          <div className="modal" onClick={() => setSelectedImg(null)}>
            <img src={selectedImg} className="modal-img" />
          </div>
        )}

        <button onClick={() => setStep(5)}>Next ➡️</button>
      </div>
    );
  }

  // 🎉 FINAL
  if (step === 5) {
    confetti({ particleCount: 400, spread: 150 });

    return (
      <div className="final">
        <h1>🎉 HAPPY BIRTHDAY 🎉</h1>
        <p>You mean everything to me 💖</p>
      </div>
    );
  }
}