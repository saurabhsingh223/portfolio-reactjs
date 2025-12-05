import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Personal Portfolio Website',
      description: 'A modern, elegant, and fully responsive portfolio website built with React.js and Vite. Features a beautiful dark theme with teal gradient accents, smooth animations, and optimized performance. Showcases projects, skills, and professional experience with an intuitive user interface.',
      technologies: ['React', 'Vite', 'CSS3', 'JavaScript', 'Responsive Design'],
      features: [
        'Modern dark theme with teal gradients',
        'Fully responsive across all devices',
        'Smooth scrolling and animations',
        'SEO optimized with meta tags'
      ],
      github: 'https://github.com/saurabhsingh223/personal-website',
      demo: '#',
      image: '/projects/portfolio.jpg'
    },
    {
      title: 'PixScribe',
      description: 'An innovative AI-powered web application that generates stunning images from text descriptions. Built with modern web technologies and integrated with advanced AI models to transform creative ideas into visual reality.',
      technologies: ['React', 'Node.js', 'OpenAI API', 'MongoDB', 'Express'],
      features: [
        'Text-to-image generation using AI',
        'User authentication and gallery',
        'Image customization options',
        'Responsive design'
      ],
      github: '#',
      demo: '#',
      image: '/projects/pixscribe.jpg'
    },
    {
      title: 'HomeFixora',
      description: 'A comprehensive platform connecting users with nearby home service providers. Features real-time location tracking, service booking, and provider ratings to make home maintenance hassle-free.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Google Maps API', 'Socket.io'],
      features: [
        'Location-based service search',
        'Real-time booking system',
        'Provider ratings and reviews',
        'Secure payment integration'
      ],
      github: '#',
      demo: '#',
      image: '/projects/homefixora.jpg'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Showcasing my recent work and creative solutions
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="project-image">
                <div className="image-placeholder">
  {project.image.startsWith('/') ? (
    <img 
      src={project.image} 
      alt={project.title} 
      style={{width: '100%', height: '100%', objectFit: 'cover'}} 
    />
  ) : (
    <span className="project-emoji">{project.image}</span>
  )}
</div>
                <div className="project-overlay">
                  <div className="overlay-content">
                    <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                      </svg>
                      <span>GitHub</span>
                    </a>
                    <a href={project.demo} className="project-link" target="_blank" rel="noopener noreferrer">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  <h4 className="features-title">Key Features:</h4>
                  <ul className="features-list">
                    {project.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-tech">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
