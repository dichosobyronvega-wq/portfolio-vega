import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [dateTime, setDateTime] = useState("");
  const [bgColor, setBgColor] = useState("");

  // JavaScript Functions converted to React state
  const showMessage = () => {
    alert("Welcome to Andre Byron Vega's Portfolio!");
  };

  const changeColor = () => {
    setBgColor("lightblue");
  };

  const resetColor = () => {
    setBgColor("");
  };

  const showDate = () => {
    const now = new Date();
    setDateTime("Today's Date and Time: " + now.toLocaleString());
  };

  // Intersection Observer implementation for smooth fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-body" style={{ backgroundColor: bgColor }}>
      <div className="container">
        <header>
          <h1>Andre Byron D. Vega</h1>

          {/* Pointing to your existing asset path from image_fc2567.png */}
          <img
            src="./Mypic.png" 
            width="200"
            height="200"
            alt="My Profile Picture"
          />

          <p>Aspiring Web Developer</p>
          <hr />
          <nav>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
          <hr />
        </header>

        <section id="about" className="reveal">
          <h2>About Me</h2>
          <p>
            Hello! My name is Andre Byron Vega. I am learning HTML, CSS,
            JavaScript, and web development. I enjoy building websites and
            improving my coding skills.
          </p>
        </section>

        <hr />

        <section id="projects" className="reveal">
          <h2>My Projects</h2>
          <ul>
            <li>A simple personal website built using HTML.</li>
            <li>A school project webpage.</li>
            <li>A basic login form page.</li>
          </ul>
        </section>

        <hr />

        <section id="skills" className="reveal">
          <h2>Skills</h2>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
          </ul>
        </section>

        <hr />

        <section className="reveal">
          <h2>JavaScript Functions</h2>
          <button onClick={showMessage}>Show Welcome Message</button>
          <button onClick={changeColor}>Change Background Color</button>
          <button onClick={showDate}>Show Date &amp; Time</button>
          <button onClick={resetColor}>Reset Background</button>
          <p id="date">{dateTime}</p>
        </section>

        <hr />

        <section id="contact" className="reveal">
          <h2>Contact Me</h2>
          <p>
            Email:{" "}
            <a href="mailto:dichosobyronvega@gmail.com">
              dichosobyronvega@gmail.com
            </a>
          </p>
          <p>
            Phone:{" "}
            <a href="tel:09956391952">09956391952</a>
          </p>
        </section>

        <hr />

        <footer>
          <p>© 2026 Andre Byron D. Vega — All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
}