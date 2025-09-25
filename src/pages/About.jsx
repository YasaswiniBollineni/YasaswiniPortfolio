import { Eye, MessageSquare } from 'lucide-react'
import '../styles/About.css'
import profileImage from '../assets/WhatsApp Image 2025-09-13 at 11.46.56 AM.jpeg'

const About = () => {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="about">
      <div className="container">
        <div className="section">
          <h1 className="section-title">
            <span style={{ color: '#007bff' }}>About</span> <span className="title-text">Me</span>
          </h1>
          
          <div className="about-content">
            <div className="about-image">
              <img src={profileImage} alt="About Yasaswini" />
            </div>
            
            <div className="about-text">
              <p>
              I am a recent Computer Science and Engineering graduate with a strong passion
               for software development. I enjoy building applications, exploring new technologies,
                and continuously improving my technical skills.
              </p>
              
              <p>
                My expertise includes Python, Basic Java, HTML, CSS, Bootstrap, Angular, and NodeJS,
                along with familiarity in MySQL and MongoDB for database management.
                I’ve also explored Machine Learning and Deep Learning frameworks and actively use Git for 
                version control.
              </p>
              
              <p>
                
                  Beyond academics, I have been a college fest organizer, gaining valuable teamwork and 
                  leadership experience, and I’ve conducted peer learning sessions on Git for juniors, reflecting 
                  my interest in collaboration and knowledge sharing.
              </p>
              
              <p>
              I am eager to grow as a Full Stack Developer and contribute innovative projects that make an impact to the society.
              </p>
              
             






              <div className="about-actions">
                <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
                  <Eye size={20} />
                  View Projects
                </button>
                <button onClick={() => scrollToSection('contact')} className="btn btn-secondary">
                  <MessageSquare size={20} />
                  Get in Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About