import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./App.css";
import venkateswara from "./assets/hero.png";

function App() {

  useEffect(() => {
    const timer = setTimeout(() => {
      const speech = new SpeechSynthesisUtterance(
        "Om Namo Venkatesaya"
      );

      speech.lang = "en-IN";
      speech.rate = 0.8;
      speech.pitch = 1;

      window.speechSynthesis.speak(speech);
    }, 1000);

    return () => {
      clearTimeout(timer);
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div className="first-page">
      <img
        src={venkateswara}
        alt="Venkateswara Swamy"
        className="god-image"
      />

      <h1>🙏 DarshanEase</h1>

      <h2>Om Namo Venkatesaya</h2>

      <p>Book Your Temple Darshan Easily Online</p>

      <Link to="/login" className="login-button">
        Login
      </Link>
    </div>
  );
}

export default App;