import { useState } from "react";
import "./MobileIntro.css";

export default function MobileIntro({ onBegin }) {
  return (
    <div className="mobile-intro-overlay">
      <div className="mobile-intro-content">
        <h1 className="mobile-intro-title">
          <span className="title-emoji">🗣🎹</span>
          <br />
          Talking Piano
        </h1>
        <p className="mobile-intro-description">
          Transform your voice into musical notes in real-time. 
          Record, visualize, and play back your vocal melodies as MIDI instruments.
        </p>
        <button onClick={onBegin} className="mobile-intro-button">
          Begin
        </button>
      </div>
    </div>
  );
}
