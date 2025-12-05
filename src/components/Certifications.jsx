import React from 'react';
import './Certifications.css';

const Certifications = () => {
  const certifications = [
    {
      title: 'JavaScript Certification',
      issuer: 'GeeksforGeeks',
      date: 'Jul 2025',
      description: 'Comprehensive certification covering JavaScript fundamentals, ES6+ features, DOM manipulation, and modern JavaScript practices.',
      image: '/certifications/javascript-gfg.jpg', // Add your certificate image here
      credentialUrl: '#', // Add your credential URL here
      skills: ['JavaScript', 'ES6+', 'DOM', 'Async/Await']
    },
    {
      title: 'Java Basics Certification',
      issuer: 'HackerRank',
      date: 'Aug 2025',
      description: 'Certification demonstrating proficiency in Java programming fundamentals, object-oriented programming concepts, and problem-solving skills.',
      image: '/certifications/java-hackerrank.jpg', // Add your certificate image here
      credentialUrl: '#', // Add your credential URL here
      skills: ['Java', 'OOP', 'Data Structures', 'Problem Solving']
    },
    {
      title: 'Python Essentials Certification',
      issuer: 'Cisco Networking Academy',
      date: 'Apr 2025',
      description: 'Professional certification covering Python programming essentials, including syntax, data types, control structures, and practical applications.',
      image: '/certifications/python-cisco.jpg', // Add your certificate image here
      credentialUrl: '#', // Add your credential URL here
      skills: ['Python', 'Programming Logic', 'Data Types', 'Functions']
    }
  ];

  return (
    <section id="certifications" className="certifications">
      <div className="certifications-container">
        <div className="section-header">
          <h2 className="section-title">Certifications</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Professional certifications and achievements
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <div 
              key={index} 
              className="cert-card" 
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="cert-image-container">
                <div className="cert-image-wrapper">
                  {cert.image.startsWith('/') ? (
                    <img 
                      src={cert.image} 
                      alt={`${cert.title} Certificate`}
                      className="cert-image"
                      onError={(e) => {
                        // Fallback to placeholder if image doesn't exist
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className="cert-placeholder" style={{ display: cert.image.startsWith('/') ? 'none' : 'flex' }}>
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                    <p>Certificate Image</p>
                  </div>
                </div>
                <div className="cert-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                  </svg>
                </div>
              </div>

              <div className="cert-content">
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-issuer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <span>{cert.issuer}</span>
                </div>
                <div className="cert-date">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  <span>{cert.date}</span>
                </div>
                
                <p className="cert-description">{cert.description}</p>
                
                <div className="cert-skills">
                  {cert.skills.map((skill, i) => (
                    <span key={i} className="skill-badge">{skill}</span>
                  ))}
                </div>

                {cert.credentialUrl && cert.credentialUrl !== '#' && (
                  <a 
                    href={cert.credentialUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="cert-link"
                  >
                    <span>View Credential</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
