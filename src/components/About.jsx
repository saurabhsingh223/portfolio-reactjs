import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <div className="title-underline"></div>
        </div>

        {/* Achievement Highlights Banner */}
        <div className="achievements-banner">
          <div className="achievement-badge">
            <span className="badge-icon">🏆</span>
            <div className="badge-content">
              <span className="badge-number">3</span>
              <span className="badge-label">Certifications</span>
            </div>
          </div>
          <div className="achievement-badge">
            <span className="badge-icon">💻</span>
            <div className="badge-content">
              <span className="badge-number">200+</span>
              <span className="badge-label">LeetCode & GFG Problems</span>
            </div>
          </div>
          <div className="achievement-badge">
            <span className="badge-icon">🎓</span>
            <div className="badge-content">
              <span className="badge-number">8.4</span>
              <span className="badge-label">CGPA in MCA</span>
            </div>
          </div>
          <div className="achievement-badge">
            <span className="badge-icon">💼</span>
            <div className="badge-content">
              <span className="badge-number">Intern</span>
              <span className="badge-label">CodeAlpha Tech</span>
            </div>
          </div>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              I'm a passionate Full Stack Developer currently pursuing my MCA (2nd year) at KIET Group of Institutions. 
              With a strong foundation in both frontend and backend technologies, I specialize in creating robust, 
              scalable web applications that deliver exceptional user experiences.
            </p>
            
            <p className="about-paragraph">
              My journey in web development has equipped me with expertise across the entire development stack. 
              From crafting intuitive user interfaces with React to building powerful backend systems with Node.js 
              and managing databases, I thrive on transforming complex problems into elegant solutions.
            </p>
            
            <p className="about-paragraph">
              I believe in writing clean, maintainable code and staying updated with the latest industry trends. 
              Whether it's developing innovative projects like PixScribe or HomeFixora, or contributing to 
              real-world applications during my internship at CodeAlpha Technologies, I'm always eager to learn 
              and push the boundaries of what's possible in web development.
            </p>

            <p className="about-paragraph">
              I'm deeply passionate about <strong style={{color: '#14b8a6'}}>Data Structures and Algorithms</strong> and 
              actively participate in competitive programming. I regularly solve problems on platforms like LeetCode 
              and GeeksforGeeks to sharpen my problem-solving skills and algorithmic thinking. This continuous practice 
              helps me write more efficient code and tackle complex challenges with confidence.
            </p>

            <div className="coding-profiles">
              <h4 className="profiles-title">🏆 Coding Profiles</h4>
              <div className="profiles-links">
                <a 
                  href="https://leetcode.com/u/sksinghs318/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="profile-link"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
                  </svg>
                  <div className="profile-info">
                    <span className="profile-name">LeetCode</span>
                    <span className="profile-username">@sksinghs318</span>
                  </div>
                </a>

                <a 
                  href="https://www.geeksforgeeks.org/user/saurabh_kumar_singh_kiet/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="profile-link"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-3.116-.016 3.04 3.04 0 0 1-2.135-2.078 3.334 3.334 0 0 1-.026-.857h7.795a.036.036 0 0 0 .035-.038v-.524c0-.018-.007-.035-.02-.047a.04.04 0 0 0-.016-.011 8.857 8.857 0 0 0-.474-1.812 6.225 6.225 0 0 0-.981-1.616 4.83 4.83 0 0 0-1.508-1.178 4.76 4.76 0 0 0-2.02-.433 5.15 5.15 0 0 0-2.042.433 5.22 5.22 0 0 0-1.663 1.204 5.64 5.64 0 0 0-1.096 1.812 6.347 6.347 0 0 0-.388 2.262c0 .834.129 1.607.388 2.262a5.64 5.64 0 0 0 1.096 1.812 5.22 5.22 0 0 0 1.663 1.204 5.15 5.15 0 0 0 2.042.433 5.23 5.23 0 0 0 2.42-.578 4.213 4.213 0 0 0 1.663-1.556l.035-.052.05-.078.053-.081.054-.084.053-.085.052-.086.051-.087.05-.088.05-.089.048-.09.049-.09.048-.092.047-.092.047-.093.046-.094.045-.094.045-.095.044-.096.043-.096.043-.097.042-.098.041-.099.041-.1.04-.1.04-.102.038-.102.038-.103.037-.104.036-.105.036-.106.035-.106.034-.107.033-.108.033-.109.032-.11.031-.11.03-.112.03-.112.029-.113.028-.114.027-.115.027-.115.026-.116.025-.117.024-.118.024-.118.023-.119.022-.12.021-.121.02-.121.02-.122.019-.123.018-.124.017-.125.016-.125.016-.126.014-.127.014-.127.013-.128.012-.129.011-.13.01-.13.01-.131.008-.132.007-.133.006-.133.005-.134.004-.135.003-.136.002-.136.001-.137v-.138l-.001-.138-.002-.139-.003-.14-.004-.14-.005-.141-.006-.142-.007-.143-.008-.143-.009-.144-.01-.145-.011-.146-.012-.147-.013-.147-.014-.148-.015-.149-.016-.15-.017-.151-.018-.151-.019-.152-.02-.153-.021-.154-.022-.155-.023-.156-.024-.156-.025-.157-.026-.158-.027-.159-.028-.16-.029-.161-.03-.162-.031-.162-.032-.163-.033-.164-.034-.165-.035-.166-.036-.167-.037-.168-.038-.169-.039-.17-.04-.17-.041-.172-.042-.172-.043-.173-.044-.174-.045-.175-.046-.176-.047-.177-.048-.178-.049-.179-.05-.18-.052-.181-.052-.182-.053-.183-.054-.184-.055-.185-.056-.186-.057-.187-.058-.188-.059-.189-.06-.19-.061-.191-.062-.192-.063-.193-.064-.194-.065-.195-.066-.196-.067-.197-.068-.198-.069-.199-.07-.2-.071-.201-.072-.202-.073-.203-.074-.204-.075-.205-.076-.206-.077-.207-.078-.208-.079-.209-.08-.21-.081-.211-.082-.212-.083-.213-.084-.214-.085-.215-.086-.216-.087-.217-.088-.218-.089-.219-.09-.22-.091-.221-.092-.222-.093-.223-.094-.224-.095-.225-.096-.226-.097-.227-.098-.228-.099-.229-.1-.23-.101-.231-.102-.232-.103-.233-.104-.234-.105-.235-.106-.236-.107-.237-.108-.238-.109-.239-.11-.24-.111-.241-.112-.242-.113-.243-.114-.244-.115-.245-.116-.246-.117-.247-.118-.248-.119-.249-.12-.25-.121-.251-.122-.252-.123-.253-.124-.254-.125-.255-.126-.256-.127-.257-.128-.258-.129-.259-.13-.26-.131-.261-.132-.262-.133-.263-.134-.264-.135-.265-.136-.266-.137-.267-.138-.268-.139-.269-.14-.27-.141-.271-.142-.272-.143-.273-.144-.274-.145-.275-.146-.276-.147-.277-.148-.278-.149-.279-.15-.28-.151-.281-.152-.282-.153-.283-.154-.284-.155-.285-.156-.286-.157-.287-.158-.288-.159-.289-.16-.29-.161-.291-.162-.292-.163-.293-.164-.294-.165-.295-.166-.296-.167-.297-.168-.298-.169-.299-.17-.3-.171-.301-.172-.302-.173-.303-.174-.304-.175-.305-.176-.306-.177-.307-.178-.308-.179-.309-.18-.31-.181-.311-.182-.312-.183-.313-.184-.314-.185-.315-.186-.316-.187-.317-.188-.318-.189-.319-.19-.32-.191-.321-.192-.322-.193-.323-.194-.324-.195-.325-.196-.326-.197-.327-.198-.328-.199-.329-.2-.33-.201-.331-.202-.332-.203-.333-.204-.334-.205-.335-.206-.336-.207-.337-.208-.338-.209-.339-.21-.34-.211-.341-.212-.342-.213-.343-.214-.344-.215-.345-.216-.346-.217-.347-.218-.348-.219-.349-.22-.35-.221-.351-.222-.352-.223-.353-.224-.354-.225-.355-.226-.356-.227-.357-.228-.358-.229-.359-.23-.36-.231-.361-.232-.362-.233-.363-.234-.364-.235-.365-.236-.366-.237-.367-.238-.368-.239-.369-.24-.37-.241-.371-.242-.372-.243-.373-.244-.374-.245-.375-.246-.376-.247-.377-.248-.378-.249-.379-.25-.38-.251-.381-.252-.382-.253-.383-.254-.384-.255-.385-.256-.386-.257-.387-.258-.388-.259-.389-.26-.39-.261-.391-.262-.392-.263-.393-.264-.394-.265-.395-.266-.396-.267-.397-.268-.398-.269-.399-.27-.4"/>
                  </svg>
                  <div className="profile-info">
                    <span className="profile-name">GeeksforGeeks</span>
                    <span className="profile-username">Saurabh Kumar Singh - KIET</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="about-stats">
              <div className="stat-item">
                <h3 className="stat-number">200+</h3>
                <p className="stat-label">Coding Problems Solved</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">15+</h3>
                <p className="stat-label">Technologies Mastered</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">10+</h3>
                <p className="stat-label">Projects Built</p>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="about-card">
              <div className="card-content">
                <div className="info-item">
                  <span className="info-icon">📍</span>
                  <div>
                    <h4>Location</h4>
                    <p>Ghaziabad, Delhi NCR</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <span className="info-icon">🎓</span>
                  <div>
                    <h4>Education</h4>
                    <p>MCA, 2nd Year</p>
                    <p className="info-subtitle">KIET Group of Institutions</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <span className="info-icon">💼</span>
                  <div>
                    <h4>Experience</h4>
                    <p>Frontend Developer Intern</p>
                    <p className="info-subtitle">CodeAlpha Technologies</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <span className="info-icon">🚀</span>
                  <div>
                    <h4>Focus</h4>
                    <p>Full Stack Development</p>
                    <p className="info-subtitle">MERN Stack Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
