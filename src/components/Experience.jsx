import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: 'Frontend Developer Intern',
      company: 'CodeAlpha Technologies',
      duration: '2 Months',
      period: 'Jul - Aug 2025',
      description: 'Contributed to developing responsive web applications and enhanced user interfaces using modern frontend technologies.',
      responsibilities: [
        'Developed responsive web interfaces using React.js and modern CSS',
        'Collaborated with the development team on multiple client projects',
        'Implemented UI/UX designs and ensured cross-browser compatibility',
        'Participated in code reviews and learned industry best practices',
        'Worked with REST APIs to integrate frontend with backend services'
      ],
      technologies: ['React', 'JavaScript', 'HTML/CSS', 'Git', 'REST APIs']
    }
  ];

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'KIET Group of Institutions',
      year: '2nd Year',
      period: '2024 - 2026',
      cgpa: '8.4 CGPA',
      description: 'Pursuing advanced studies in computer applications with focus on full stack development, data structures, algorithms, and software engineering principles.',
      highlights: [
        'Specialized in Full Stack Web Development',
        'Active participation in coding competitions',
        'Member of technical clubs and societies',
        'Strong foundation in DSA and System Design'
      ]
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Rajarshi School of Management and Technologies, Varanasi',
      year: 'Completed',
      period: '2020 - 2023',
      cgpa: '65.66%',
      description: 'Completed undergraduate degree in computer applications with comprehensive knowledge of programming fundamentals, web technologies, and database management.',
      highlights: [
        'Strong foundation in programming languages',
        'Developed multiple academic projects',
        'Learned core concepts of software development',
        'Built expertise in web technologies'
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <div className="section-header">
          <h2 className="section-title">Experience & Education</h2>
          <div className="title-underline"></div>
        </div>

        <div className="timeline">
          {/* Experience Section */}
          <div className="timeline-section">
            <h3 className="timeline-heading">
              <span className="heading-icon">💼</span>
              Work Experience
            </h3>
            
            {experiences.map((exp, index) => (
              <div key={index} className="timeline-item" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <div>
                      <h4 className="timeline-role">{exp.role}</h4>
                      <h5 className="timeline-company">{exp.company}</h5>
                    </div>
                    <div className="timeline-duration">
                      <span className="duration-badge">{exp.duration}</span>
                      <span className="period-text">{exp.period}</span>
                    </div>
                  </div>
                  
                  <p className="timeline-description">{exp.description}</p>
                  
                  <div className="timeline-details">
                    <h6 className="details-title">Key Responsibilities:</h6>
                    <ul className="responsibilities-list">
                      {exp.responsibilities.map((resp, i) => (
                        <li key={i}>{resp}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="timeline-tech">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education Section */}
          <div className="timeline-section">
            <h3 className="timeline-heading">
              <span className="heading-icon">🎓</span>
              Education
            </h3>
            
            {education.map((edu, index) => (
              <div key={index} className="timeline-item" style={{ animationDelay: `${(index + 1) * 0.2}s` }}>
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <div>
                      <h4 className="timeline-role">{edu.degree}</h4>
                      <h5 className="timeline-company">{edu.institution}</h5>
                    </div>
                    <div className="timeline-duration">
                      <span className="duration-badge">{edu.year}</span>
                      <span className="period-text">{edu.period}</span>
                    </div>
                  </div>
                  
                  <p className="timeline-description">{edu.description}</p>
                  
                  {edu.cgpa && (
                    <div style={{ 
                      display: 'inline-block', 
                      padding: '0.5rem 1rem', 
                      background: 'rgba(20, 184, 166, 0.15)', 
                      borderRadius: '8px', 
                      marginTop: '1rem',
                      marginBottom: '1rem'
                    }}>
                      <span style={{ 
                        color: '#14b8a6', 
                        fontWeight: '600',
                        fontSize: '1rem'
                      }}>
                        📊 {edu.cgpa}
                      </span>
                    </div>
                  )}
                  
                  <div className="timeline-details">
                    <h6 className="details-title">Highlights:</h6>
                    <ul className="responsibilities-list">
                      {edu.highlights.map((highlight, i) => (
                        <li key={i}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
