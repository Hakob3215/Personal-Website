import React from 'react';
import resumePdf from '../assets/Hakob_Atajyan_R.pdf';

function Footer() {
  return (
    <footer className="site-footer">
      <span>&copy; {new Date().getFullYear()} Hakob Atajyan</span>
      <div className="footer-links">
        <a href="mailto:hakobatajyan@gmail.com">hakobatajyan@gmail.com</a>
        <a href="https://github.com/Hakob3215" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/hakob-atajyan" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={resumePdf} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      </div>
    </footer>
  );
}

export default Footer;
