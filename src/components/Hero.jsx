import "../components/styles/main.css";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";



export default function Hero() {
  const [isDark, setIsDark] = useState(false);

  const handleToggle = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <section className={`hero ${isDark ? "dark" : ""}`}>
      
      {/* THEME TOGGLE */}
      <ThemeToggle isDark={isDark} onToggle={handleToggle} />

      <div className="hero-inner">

        <h1 className="hero-title">
          Abhijit Mondal
        </h1>

        <div className="hero-role">
          <span className="line"></span>
          <span className="role-text">FRONTEND ENGINEER</span>
        </div>

        <p className="hero-subtitle">
          Building interfaces that think, feel and respond.
        </p>

        <div className="hero-actions">
          <a href="#Viewwork" className="btn primary no-underline">View Work</a>
          <a href="#Getintouch" className="btn primary no-underline">Get in Touch</a>
          {/* <button className="btn primary">View Work</button> */}
          {/* <button className="btn secondary">Get in Touch</button> */}
        </div>

      </div>
    </section>
  );
}











