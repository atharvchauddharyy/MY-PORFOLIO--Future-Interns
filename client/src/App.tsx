import React from 'react';
import './App.css'; 

function App() {
  return (
    <div className="App">
      
      {/* 1. NAVIGATION BAR */}
      <nav className="navbar">
        <div className="logo">HELLO</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* 2. HERO INTRO SECTION */}
      <header id="home" className="hero">
        <h1>Hi, I'm <span className="highlight-text">Atharv Chaudhary</span></h1>
        <p>Computer Science & Engineering Student | Data Science Specialization</p>
        <div className="hero-socials">
          <a href="mailto:athrvchdry@gmail.com" className="hero-link">Email: athrvchdry@gmail.com</a> | 
          <a href="tel:+918796976353" className="hero-link">Phone: +91 8796976353</a> |
          <a href="https://linkedin.com/in/atharvchaudharyy" target="_blank" rel="noreferrer" className="hero-link">LinkedIn</a>
        </div>
        <a href="#projects" className="btn hero-btn">Explore My Work</a>
      </header>

      {/* 3. INTERACTIVE RESUME & ALL DETAILS */}
      <main>
        <section id="about" className="about-section">
          <h2>About Me</h2>
          <p className="about-text">
            An ambitious and dedicated Computer Science & Engineering undergraduate specialized in Data Science, possessing
            a versatile skill set spanning software development, data analytics, and operational back-office infrastructure. 
            Driven by hard work, honesty, and continuous learning, I seek to apply analytical problem solving and technical implementation to
            enhance structural efficiency and project success within collaborative, high-growth organizations.
          </p>

          {/* DETAILED SKILLS SECTION */}
          <div className="skills-grid">
            <div className="skills-category">
              <h3>Core Tech & Web Development</h3>
              <div className="skills-container">
                <span className="skill-badge">MERN Stack Development</span>
                <span className="skill-badge">MongoDB</span>
                <span className="skill-badge">Express.js</span>
                <span className="skill-badge">React.js</span>
                <span className="skill-badge">Node.js</span>
                <span className="skill-badge">JavaScript</span>
                <span className="skill-badge">Git & GitHub</span>
                <span className="skill-badge">Web Applications</span>
                <span className="skill-badge">Responsive UI Design</span>
              </div>
            </div>
            
            <div className="skills-category">
              <h3>Analytics, Operations & Metrics</h3>
              <div className="skills-container">
                <span className="skill-badge">Data Entry</span>
                <span className="skill-badge">Data Analyst Workflows</span>
                <span className="skill-badge">Advanced MS Excel</span>
                <span className="skill-badge">Image & Video Annotation</span>
                <span className="skill-badge">Query Resolution</span>
                <span className="skill-badge">Non-voice / Chat Process</span>
                <span className="skill-badge">&gt; 30 WPM Typing Speed</span>
              </div>
            </div>

            <div className="skills-category">
              <h3>Support Infrastructure</h3>
              <div className="skills-container">
                <span className="skill-badge">Domestic Calling</span>
                <span className="skill-badge">International Calling</span>
                <span className="skill-badge">Telecaller Support</span>
                <span className="skill-badge">Customer Support Services</span>
              </div>
            </div>
          </div>

          {/* COMPLETE EDUCATION BLOCK */}
          <div className="education-block">
            <h3>Education History</h3>
            <div className="edu-item">
              <h4>SRM Institute of Science & Technology</h4>
              <p className="edu-meta">B.Tech in Computer Science and Engineering (Specialization in Data Science) | Expected 2027</p>
            </div>
            <div className="edu-item">
              <h4>Dayawati Modi Public School, Modinagar</h4>
              <p className="edu-meta">Class XII (CBSE) - Physics, Chemistry, Mathematics (PCM) | Completed</p>
            </div>
            <div className="edu-item">
              <h4>Dayawati Modi Public School, Modinagar</h4>
              <p className="edu-meta">Class X (CBSE) - General Sciences & Mathematics | Completed</p>
            </div>
          </div>

          {/* PERSONAL DETAILS & HONORS */}
          <div className="personal-details-block">
            <h3>Honors & Personal Details</h3>
            <ul className="details-list">
              <li><strong>Achievement:</strong> Gold Medalist - Khel National Inter-College Badminton Championship</li>
              <li><strong>Target Roles:</strong> IT/Software, Data Analyst, Back Office Jobs</li>
              <li><strong>Age & Gender:</strong> 20 Years | Male</li>
              <li><strong>Languages Known:</strong> English (Professional), Hindi (Native)</li>
              <li><strong>Current Location:</strong> Modinagar, Ghaziabad, Uttar Pradesh</li>
            </ul>
          </div>
        </section>

        {/* 4. PROJECTS SECTION WITH FULL TIMELINE DETAILS */}
        <section id="projects" className="projects-section">
          <h2>Featured Projects</h2>
          <div className="project-grid">
            
            {/* Cloth Gallery */}
            <div className="project-card">
              <div className="project-header">
                <h3>Cloth Gallery</h3>
                <span className="project-date">Apr 2026 - Present</span>
              </div>
              <p className="tech-tag">Tags: MERN Stack, Responsive UI Design</p>
              <ul className="project-bullets">
                <li>Engineered a comprehensive full-featured e-commerce platform for seamless clothing apparel retail shopping, implementing dynamic product listings and structured multi-category nested browsing.</li>
                <li>Built and optimized a scalable persistent shopping cart functionality targeted at maintaining a completely frictionless, high-performance user experience.</li>
                <li>Currently refining and expanding robust backend data processing capabilities, optimization frameworks for query handling, and systematically deploying progressive feature upgrades.</li>
              </ul>
            </div>

            {/* ReptiSafe */}
            <div className="project-card">
              <div className="project-header">
                <h3>ReptiSafe</h3>
                <span className="project-date">Mar 2026 - Apr 2026</span>
              </div>
              <p className="tech-tag">Tags: MERN Stack, Netlify Deployment</p>
              <ul className="project-bullets">
                <li>Developed a fully operational full-stack web application designed to facilitate and streamline specialized reptile rescue services globally.</li>
                <li>Implemented crucial real-time functionalities including explicit user sighting reports and immediate mapping interface integrations with localized rescue volunteers.</li>
                <li>Architected the complete software lifecycle keeping rigorous public safety guidelines and holistic wildlife conservation goals in mind, ensuring perfectly responsive cross-device system capabilities.</li>
              </ul>
            </div>

          </div>
        </section>

        {/* 5. MOBILE RESPONSIVE CONTACT FORM */}
        <section id="contact" className="contact-section">
          <h2>Get In Touch</h2>
          <p className="contact-subtitle">If you have any job opportunities, project collaborations or queries, feel free to send a message!</p>
          
          <form action="https://formspree.io/f/xgoqkepb" method="POST" className="contact-form">
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email Address" required />
            <textarea name="message" rows={5} placeholder="Write your proposal or message here..." required></textarea>
            <button type="submit" className="btn submit-btn">Send Message</button>
          </form>
        </section>
      </main>

      {/* 6. FOOTER */}
      <footer className="footer">
        <p>&copy; 2026 Atharv Chaudhary | All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;