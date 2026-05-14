import React from 'react';
import '../styles/about.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-container">
        <h1>About Me</h1>
        
        <div className="about-content">
          <div className="about-text">
            <h2>Hi, I'm a Full Stack Developer</h2>
            <p>
              I'm passionate about building beautiful, functional web applications that solve real-world problems. 
              With expertise in both frontend and backend development, I create seamless user experiences and robust server solutions.
            </p>

            <h3>My Journey</h3>
            <p>
              Started my development journey with web technologies and have since expanded my skills across the entire stack. 
              I believe in writing clean, maintainable code and following best practices in software development.
            </p>

            <h3>What I Do</h3>
            <ul>
              <li>Build responsive, user-friendly web interfaces</li>
              <li>Design and implement scalable backend systems</li>
              <li>Integrate databases with applications</li>
              <li>Deploy and maintain production applications</li>
              <li>Collaborate with teams to deliver quality projects</li>
            </ul>
          </div>

          <div className="about-stats">
            <div className="stat">
              <h4>Projects</h4>
              <p>15+</p>
            </div>
            <div className="stat">
              <h4>Experience</h4>
              <p>3+ Years</p>
            </div>
            <div className="stat">
              <h4>Technologies</h4>
              <p>20+</p>
            </div>
            <div className="stat">
              <h4>Clients</h4>
              <p>10+</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
