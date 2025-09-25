import Card from '../components/Card'
import '../styles/Skills.css'
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiBootstrap,
  SiPython,
  SiNodedotjs,
  SiPhp,
  SiOracle,
  SiMysql,
  SiMongodb,
  SiTensorflow,
  SiGit,
  SiGithub,
  
  
} from 'react-icons/si'
import { MdBarChart } from 'react-icons/md'
import { VscVscode } from 'react-icons/vsc'
import { AiFillFileWord, AiFillFileExcel } from 'react-icons/ai'
import { FaBrain, FaFigma } from 'react-icons/fa'

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: [
        { name: "HTML", icon: <SiHtml5 />, color: "#e34c26" },
        { name: "CSS", icon: <SiCss3 />, color: "#1572b6" },
        { name: "JavaScript", icon: <SiJavascript />, color: "#f7df1e" },
        { name: "React", icon: <SiReact />, color: "#61dafb" },
        { name: "Bootstrap", icon: <SiBootstrap />, color: "#7952b3" }
      ]
    },
    {
      category: "Backend Development", 
      skills: [
        { name: "Python", icon: <SiPython />, color: "#3776ab" },
        { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
        { name: "PHP", icon: <SiPhp />, color: "#777bb4" }
      ]
    },
    {
      category: "Database Management",
      skills: [
        { name: "Oracle", icon: <SiOracle />, color: "#F80000" },
        { name: "MySQL", icon: <SiMysql />, color: "#4479a1" },
        { name: "MongoDB", icon: <SiMongodb />, color: "#47a248" }
        
      ]
    },
    {
      category: "Tools & Others",
      skills: [
        { name: "Machine Learning", icon: <FaBrain />, color: "#0EA5E9" },
        { name: "Deep Learning", icon: <SiTensorflow />, color: "#FF6F00" },
        { name: "Power BI", icon: <MdBarChart />, color: "#F2C811" },
        { name: "Git", icon: <SiGit />, color: "#f05032" },
        { name: "GitHub", icon: <SiGithub />, color: "#333333" },
        { name: "VS Code", icon: <VscVscode />, color: "#007acc" },
        { name: "Figma", icon: <FaFigma />, color: "#f24e1e" },
        { name: "Word", icon: <AiFillFileWord />, color: "#2B579A" },
        { name: "Excel", icon: <AiFillFileExcel />, color: "#217346" }
      ]
    }
  ]

  return (
    <div className="skills">
      <div className="container">
        <div className="section">
          <h1 className="section-title">
            <span style={{ color: '#007bff' }}>Technical</span> <span className="title-text">Skills</span>
          </h1>
          
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h2 className="category-title">
                {category.category === "Frontend Development" && (
                  <>
                    <span style={{ color: '#007bff' }}>Frontend</span> <span className="title-text">Development</span>
                  </>
                )}
                {category.category === "Backend Development" && (
                  <>
                    <span style={{ color: '#007bff' }}>Backend</span> <span className="title-text">Development</span>
                  </>
                )}
                {category.category === "Database Management" && (
                  <>
                    <span style={{ color: '#007bff' }}>Database</span> <span className="title-text">Management</span>
                  </>
                )}
                {category.category === "Tools & Others" && (
                  <>
                    <span style={{ color: '#007bff' }}>Tools</span> <span className="title-text">& Others</span>
                  </>
                )}
              </h2>
              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <Card key={skillIndex} className="skill-card">
                    <div className="skill-icon" style={{ color: skill.color }}>
                      {skill.icon}
                    </div>
                    <h3>{skill.name}</h3>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Skills