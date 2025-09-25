import { Github, Linkedin, Mail, Phone } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Yasaswini Portfolio</h3>
            <p>Full Stack Developer passionate about creating amazing web experiences.</p>
            <div className="social-links">
              <a href="https://github.com/YasaswiniBollineni" target="_blank" rel="noopener noreferrer">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/YasaswiniBollineni" target="_blank" rel="noopener noreferrer">
                <Linkedin size={20} />
              </a>
              <a href="mailto:yasaswinibollineni25@gmail.com">
                <Mail size={20} />
              </a>
              <a href="tel:+918247626375">
                <Phone size={20} />
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <div className="footer-links">
              <button onClick={() => scrollToSection('home')}>Home</button>
              <button onClick={() => scrollToSection('about')}>About</button>
              <button onClick={() => scrollToSection('projects')}>Projects</button>
              <button onClick={() => scrollToSection('contact')}>Contact</button>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Services</h4>
            <div className="footer-links">
              <span>Web Development</span>
              <span>UI/UX Design</span>
              <span>Mobile Apps</span>
              <span>Consulting</span>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Yasaswini Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer