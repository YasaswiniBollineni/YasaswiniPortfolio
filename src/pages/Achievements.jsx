import Card from '../components/Card'
import { Award, Trophy } from 'lucide-react'
import '../styles/Achievements.css'

const Achievements = () => {
  const achievements = [
    {
      title: "Bronze Medal – Academic Excellence",
      description: "Awarded the Bronze Medal in recognition of outstanding performance in the Computer Science and Engineering branch, graduating with an exceptional CGPA of 9.17. This achievement highlights consistent academic dedication and excellence throughout B.Tech.",
      icon: <Award className="achievement-icon" />,
      date: "2025",
      category: "Academic Excellence",
      highlights: [
        "Ranked among the top performers in the department",
        "Maintained strong academic consistency across all semesters",
        "Recognized for excellence in Computer Science branch",
        "Demonstrated commitment to both academics and technical growth"
      ]
    },
    {
      title: "Ideathon – Renewal Schooling (Finalist & 2nd Place)",
      description: "Our team's innovative idea \"Renewal Schooling\" was selected for the final round of the Ideathon, where we proudly secured 2nd place. We developed a web platform designed to help students learn and grow through interactive online recorded classes.",
      icon: <Trophy className="achievement-icon" />,
      date: "2024", 
      category: "Competition",
      highlights: [
        "Built using HTML, CSS, JavaScript, React, and SQL",
        "Designed an interactive platform for student learning and growth",
        "Provided easy access to recorded sessions for self-paced learning",
        "Showcased teamwork, creativity, and problem-solving in the competition"
      ]
    }
  ]

  return (
    <div className="achievements">
      <div className="container">
        <div className="section">
          <h1 className="section-title">
            <span style={{ color: '#007bff' }}>Achieve</span><span className="title-text">ments</span>
          </h1>
          
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <Card key={index} className="achievement-card">
                <div className="achievement-header">
                  {achievement.icon}
                  <div className="achievement-meta">
                    <span className="achievement-category">{achievement.category}</span>
                    <span className="achievement-date">{achievement.date}</span>
                  </div>
                </div>
                
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-description">{achievement.description}</p>
                
                <div className="achievement-highlights">
                  <h4>Key Highlights:</h4>
                  <ul>
                    {achievement.highlights.map((highlight, i) => (
                      <li key={i}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Achievements