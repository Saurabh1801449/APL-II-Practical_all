import React from 'react';
import './App.css';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaLink } from 'react-icons/fa';

const App = () => (
  <div className="resume-container">
    <Header />
    <main>
      <Summary />
      <Experience />
      <Projects />
      <Education />
      <Skills />
      <Certifications />
    </main>
  </div>
);

const Header = () => (
  <header className="header">
    <h1>Aniket K Patil</h1>
    <div className="contact-info">
      <a href="mailto:4222aniket@gmail.com"><FaEnvelope /> 4222aniket@gmail.com</a>
      <span><FaPhone /> +91 9022349995</span>
      <a href="https://github.com/your-github-username" target="_blank" rel="noopener noreferrer"><FaGithub /> GitHub</a>
      <a href="https://linkedin.com/in/your-linkedin-profile" target="_blank" rel="noopener noreferrer"><FaLinkedin /> LinkedIn</a>
    </div>
  </header>
);

const Summary = () => (
  <section>
    <h2>SUMMARY</h2>
    <p>Passionate B.Tech CS student focused on MERN stack, Full Stack Web/App Development, DevOps, and DSA using Java.</p>
  </section>
);

const Experience = () => (
  <section>
    <h2>WORK EXPERIENCE</h2>
    {[
      {
        company: 'Collab Vision Infosolutions',
        duration: 'Jun 2025 - present',
        desc: "Working on real-world web/app projects, building and deploying impactful solutions while sharpening technical skills."
      },
      {
        company: 'Indradeep Information Technologies Pvt. Ltd.',
        duration: 'Jul 2022 - Aug 2022',
        desc: "Six-week internship on networking, hardware setup, and troubleshooting tasks, enhancing professional technical skills."
      }
    ].map((job, idx) => (
      <div key={idx} className="job">
        <h3>{job.company}</h3>
        <p className="job-details"><em>{job.duration}</em></p>
        <p>{job.desc}</p>
      </div>
    ))}
  </section>
);

const Projects = () => (
  <section>
    <h2>PROJECTS</h2>
    {[
      { 
        title: 'DYPCET Chatbot', 
        link: '#', 
        tech: 'Agentic AI, PDF-Parser, Next.js, MySQL, Typescript', 
        points: ['AI-powered chatbot responsible for solving student/staff queries.', 'Responsive UI for all devices.'] 
      },
      { 
        title: 'Health Schedule', 
        link: '#', 
        tech: 'MERN Stack, Vercel, Render, Docker', 
        points: ['Multi-hospital appointment booking systen.', 'Admins/Doctors can interact with appointments and send prescriptions via  mails.'] 
      },
      { 
        title: 'BLOG-HUB', 
        link: '#', 
        tech: 'MERN Stack, Vercel, Render, Docker', 
        points: ['Bloggers can write and post their blogs and interact with them and other blogers.', 'Like, share, save functionalities.'] 
      }
    ].map((p, idx) => (
      <div key={idx} className="project">
        <h3>{p.title} <a href={p.link} target="_blank"><FaLink /></a></h3>
        <p className="tech-stack">{p.tech}</p>
        <ul>{p.points.map((pt, i) => <li key={i}>{pt}</li>)}</ul>
      </div>
    ))}
  </section>
);


const Education = () => (
  <section>
    <h2>EDUCATION</h2>
    <div className="education-grid">
      {[
        { school: 'D.Y. Patil College of Engineering and Technology, Kolhapur', degree: 'B.Tech - CSE | Sept. 2023 - Present', score: 'CGPA: 7.85 / 10' },
        { school: 'Government Polytechnic, Miraj', degree: 'Diploma in Computer Engineering | Jun. 2020 - May 2023', score: 'Percentage: 82.74%' },
        { school: 'City Highschool, Sangli', degree: 'SSC | Jun. 2014 - May 2020', score: 'Percentage: 93.60%' }
      ].map((ed, idx) => (
        <div key={idx} className="education-item">
          <h3>{ed.school}</h3>
          <p>{ed.degree}</p>
          <p>{ed.score}</p>
        </div>
      ))}
    </div>
  </section>
);


const Skills = () => (
  <section>
    <h2>SKILLS</h2>
    <div className="skills-grid">
      <div><h4>Languages/Frameworks</h4><p>ReactJS, NodeJS, HTML, CSS, JS, Java, Python, C, C++, PHP, Next.js</p></div>
     
    </div>
  </section>
);

const Certifications = () => (
  <section>
    <h2>CERTIFICATIONS & ACHIEVEMENTS</h2>
    <ul>
      <li>2nd Rank - Pratham Code Zonal-Level Competition, DYPCET</li>
      <li>250+ LeetCode & 100+ GFG problems solved</li>
      <li>Cybersecurity AICTE Virtual Internship by EduSkills</li>
      <li>DevOps Prerequisite Course by KodeKloud (Linux, CI/CD, Docker, Kubernetes)</li>
      <li>7th Rank in NMMS Competitive Examination</li>
    </ul>
  </section>
);

export default App;
