import "./App.css";
import { useState, useEffect } from "react";

import {
  FaGithub,
  FaTelegramPlane,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

import { FaMoon, FaSun } from "react-icons/fa";
import { motion } from "framer-motion";

function App() {
   const [dark, setDark] = useState(true);
   const [active, setActive] = useState("home");
   useEffect(() => {
  const sections = document.querySelectorAll("section");

  const handleScroll = () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    if (current) {
      setActive(current);
    }
  };

  window.addEventListener("scroll", handleScroll);

  handleScroll();

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  return (
    
    <div className={dark ? "app dark" : "app light"}>
      
      <header className="navbar" >
        <h2 className="logo">
          ERASL<span>.</span>
        </h2>

        <nav>
  <a className={active === "home" ? "active" : ""} href="#home">Home</a>
  <a  className={active === "about" ? "active" : ""} href="#about">About</a>
  <a className={active === "skills" ? "active" : ""} href="#skills">Skills</a>

  <a className={active === "contact" ? "active" : ""} href="#contact">Contact</a>
</nav>
<button
  className="theme-btn"
  onClick={() => setDark(!dark)}
>
  {dark ? <FaSun /> : <FaMoon />}
</button>
      </header>

{/* Hero Section */}
<section className="hero" id="home">

  <motion.div
    className="left"
    initial={{ opacity: 0, x: -100 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ amount: 0.4 }}
  >
    <h3>👋 Hello, I'm</h3>

    <h1>ERASL</h1>

    <h2>Frontend Developer</h2>

    <p>
      I build modern, responsive and beautiful websites using React,
      JavaScript and CSS.
    </p>

    <div className="buttons">
      <button className="btn1">Hire Me</button>
      <button className="btn2">Download CV</button>
    </div>
  </motion.div>

  <motion.div
    className="right"
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1 }}
    viewport={{ amount: 0.4 }}
  >
    <div className="circle"></div>
  </motion.div>

</section>

{/* About Section */}
<motion.section
  className="about"
  id="about"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
 viewport={{ amount: 0.4 }}
  transition={{ duration: 0.8 }}
>

  <motion.section
  className="about"
  id="about"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.3 }}
  transition={{ duration: 0.8 }}
>
  <h2 className="title">About Me</h2>

  <div className="about-box">

    <motion.div
      className="about-left"
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <h3>Frontend Developer</h3>

      <p>
        Hello! I'm ERASL, a passionate frontend developer from Uzbekistan.
        I enjoy creating modern, responsive and user-friendly websites using
        HTML, CSS, JavaScript and React.

        My goal is to become a professional Full Stack Developer and build
        high-quality web applications.
      </p>
    </motion.div>

    <motion.div
      className="about-right"
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="card"
        whileHover={{ scale: 1.05, y: -10 }}
      >
        <h2>1+</h2>
        <span>Years Learning</span>
      </motion.div>

      <motion.div
        className="card"
        whileHover={{ scale: 1.05, y: -10 }}
      >
        <h2>5+</h2>
        <span>Projects</span>
      </motion.div>

      <motion.div
        className="card"
        whileHover={{ scale: 1.05, y: -10 }}
      >
        <h2>100%</h2>
        <span>Passion</span>
      </motion.div>
    </motion.div>

  </div>
</motion.section>

</motion.section>




<motion.section
  className="skills"
  id="skills"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
 viewport={{ amount: 0.4 }}
  transition={{ duration: 0.8 }}
>
  <h2 className="title">Skills</h2>

  <div className="skills-box">

    <motion.div
      className="skill"
      whileHover={{ scale: 1.08, y: -10 }}
      transition={{ duration: 0.3 }}
   viewport={{ amount: 0.4 }}
    >
      HTML
    </motion.div>

    <motion.div
      className="skill"
      whileHover={{ scale: 1.08, y: -10 }}
      transition={{ duration: 0.3 }}
    viewport={{ amount: 0.4 }}
    >
      CSS
    </motion.div>

    <motion.div
      className="skill"
      whileHover={{ scale: 1.08, y: -10 }}
      transition={{ duration: 0.3 }}
      viewport={{ amount: 0.4 }}
    >
      JavaScript
    </motion.div>

    <motion.div
      className="skill"
      whileHover={{ scale: 1.08, y: -10 }}
      transition={{ duration: 0.3 }}
      viewport={{ amount: 0.4 }}
    >
      React
    </motion.div>

    <motion.div
      className="skill"
      whileHover={{ scale: 1.08, y: -10 }}
      transition={{ duration: 0.3 }}
      viewport={{ amount: 0.4 }}
    >
      GitHub
    </motion.div>

    <motion.div
      className="skill"
      whileHover={{ scale: 1.08, y: -10 }}
      transition={{ duration: 0.3 }}
   viewport={{ amount: 0.4 }}
    >
      Figma
    </motion.div>

  </div>
</motion.section>









<motion.section
  className="experience"
  id="experience"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
 viewport={{ amount: 0.4 }}
  transition={{ duration: 0.8 }}
>
  <h2 className="title">Experience</h2>

  <div className="timeline">

    <motion.div
      className="timeline-item"
      whileHover={{ scale: 1.05, x: 10 }}
      transition={{ duration: 0.3 }}
      viewport={{ amount: 0.4 }}
    >
      <span>2025</span>
      <h3>Started Frontend Journey</h3>
      <p>Learning HTML, CSS and JavaScript.</p>
    </motion.div>

    <motion.div
      className="timeline-item"
      whileHover={{ scale: 1.05, x: 10 }}
      transition={{ duration: 0.3 }}
      viewport={{ amount: 0.4 }}
    >
      <span>2026</span>
      <h3>React Developer</h3>
      <p>Building modern and responsive React websites.</p>
    </motion.div>

    <motion.div
      className="timeline-item"
      whileHover={{ scale: 1.05, x: 10 }}
      transition={{ duration: 0.3 }}
     viewport={{ amount: 0.4 }}
    >
      <span>Future</span>
      <h3>Full Stack Developer</h3>
      <p>Learning Node.js and Backend Development.</p>
    </motion.div>

  </div>
</motion.section>

<motion.section
  className="contact"
  id="contact"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
 viewport={{ amount: 0.4 }}
  transition={{ duration: 0.8 }}
>

  <h2 className="title">Contact Me</h2>

  <div className="contact-box">

    <div className="contact-info">
      <h3>Let's Work Together 🚀</h3>

      <p>Email: your@gmail.com</p>
      <p>Telegram: @username</p>
      <p>Phone: +998 90 123 45 67</p>
    </div>

    <div className="socials">

      <motion.a
        href="https://github.com/eraslkhalimbetov-eng"
        whileHover={{ scale: 1.3, rotate: 360 }}
        transition={{ duration: 0.4 }}
        viewport={{ amount: 0.4 }}
      >
        <FaGithub />
      </motion.a>

      <motion.a
        href="https://web.telegram.org/a/"
        whileHover={{ scale: 1.3, rotate: 360 }}
        transition={{ duration: 0.4 }}
       viewport={{ amount: 0.4 }}
      >
        <FaTelegramPlane />
      </motion.a>

      <motion.a
        href="https://www.instagram.com/khalimbetovv__7/"
        whileHover={{ scale: 1.3, rotate: 360 }}
        transition={{ duration: 0.4 }}
 viewport={{ amount: 0.4 }}
      >
        <FaInstagram />
      </motion.a>

      <motion.a
        href="https://www.linkedin.com/in/erasil-khalimbetopv-07a633427/"
        whileHover={{ scale: 1.3, rotate: 360 }}
        transition={{ duration: 0.4 }}
        viewport={{ amount: 0.4 }}
      >
        <FaLinkedin />
      </motion.a>

    </div>

    <form className="contact-form">

      <input type="text" placeholder="Your Name" />

      <input type="email" placeholder="Email" />

      <textarea
        rows="6"
        placeholder="Write your message..."
      ></textarea>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        viewport={{ amount: 0.4 }}
      >
        Send Message
      </motion.button>

    </form>

  </div>

</motion.section>

<motion.footer
  className="footer"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
 viewport={{ amount: 0.4 }}
  transition={{ duration: 1 }}
>
  <h2>ERASL.</h2>

  <p>© 2026 All Rights Reserved.</p>
</motion.footer>



    </div>
  );
}




export default App;