import React from 'react';
import './Hero.css';
import profileImage from '../assets/profile.jpg';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-greeting">Hi, I'm</h1>
            <h2 className="hero-name">Saurabh Singh</h2>
            <h3 className="hero-title">Full Stack Developer</h3>
            <p className="hero-description">
              Crafting seamless digital experiences from frontend to backend. 
              Passionate about building scalable web applications with modern technologies.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={scrollToContact}>
                Get In Touch
              </button>
              <a 
                href="/resume.pdf" 
                download="Saurabh_Singh_Resume.pdf"
                className="btn btn-secondary"
              >
                Download Resume
              </a>
              <a 
                href="https://github.com/saurabhsingh223" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                View GitHub
              </a>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="image-container">
              {/* Placeholder - comment out when using your photo */}
              {/* <div className="image-placeholder">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M20.5899 22C20.5899 18.13 16.7399 15 11.9999 15C7.25991 15 3.40991 18.13 3.40991 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className="placeholder-text">Add your photo here</p>
              </div> */}
              
              {/* Your profile image */}
              <img src={profileImage} alt="Saurabh Kumar Singh" className="profile-image" />
            </div>
            <div className="image-decoration"></div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
};

export default Hero;
