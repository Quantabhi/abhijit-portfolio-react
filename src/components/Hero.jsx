import "../components/styles/main.css";
import { ThemeToggle } from "./ThemeToggle";

export default function Hero({ isDark, onToggle }) {
  return (
    <section className={`hero ${isDark ? "dark" : ""}`}>
      
      {/* THEME TOGGLE */}
      <ThemeToggle isDark={isDark} onToggle={onToggle} />

      <div className="hero-inner">
        <h1 className="hero-title">Abhijit Mondal</h1>

        <div className="hero-role">
          <span className="line"></span>
          <span className="role-text">FRONTEND ENGINEER</span>
        </div>

        <p className="hero-subtitle">
          Building interfaces that think, feel and respond.
        </p>

        <div className="hero-actions ">
          <a href="#Viewwork" className="btn primary no-underline">View Work</a>
          <a href="#About" className="btn primary no-underline">About</a>
          <a href="mailto:xyz@gmail.com" className="btn primary no-underline">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
