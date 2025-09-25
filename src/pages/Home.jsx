import { useEffect, useState } from 'react'
import { Download, Github, Linkedin, Mail, Eye } from 'lucide-react'
import '../styles/Home.css'
import profileImage from '../assets/WhatsApp Image 2025-09-13 at 11.46.56 AM.jpeg'
import resumePDF from '../assets/Yasaswini-Bollineni.pdf'

const Home = () => {
  const [typedRole, setTypedRole] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const fullRoleText = 'Full Stack Web Developer'

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      setTypedRole(fullRoleText.slice(0, index + 1))
      index += 1
      if (index >= fullRoleText.length) {
        clearInterval(interval)
        setIsTyping(false)
      }
    }, 100) // typing speed (ms per character)
    return () => clearInterval(interval)
  }, [])

  const handleViewResume = () => {
    window.open(resumePDF, '_blank');
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = resumePDF;
    link.download = 'Yasaswini-Bollineni-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="home">
      <div className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="animate-in-1">Hello, I am <span className="highlight">Yasaswini</span></h1>
              <h2 className="animate-in-2">I'm a <span className={`highlight${isTyping ? ' typewriter' : ''}`}>{typedRole}</span></h2>
              <p className="animate-in-3">Creating impressive and impactful solutions</p>
              
              <div className="social-links animate-in-4">
                <a href="https://github.com/YasaswiniBollineni" target="_blank" rel="noopener noreferrer">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/YasaswiniBollineni" target="_blank" rel="noopener noreferrer">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:yasaswinibollineni25@gmail.com">
                  <Mail size={24} />
                </a>
              </div>
              
              <div className="resume-buttons animate-in-5">
                <button className="btn btn-primary resume-btn btn-raise" onClick={handleViewResume}>
                  <Eye size={20} />
                  View Resume
                </button>
                <button className="btn btn-secondary resume-btn btn-outline-raise" onClick={handleDownloadResume}>
                  <Download size={20} />
                  Download Resume
                </button>
              </div>
            </div>
            
            <div className="hero-image animate-in-3">
              <img src={profileImage} alt="Yasaswini Profile" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home