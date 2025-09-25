import ProjectCard from '../components/ProjectCard'
import '../styles/Projects.css'

const Projects = () => {
  const projects = [
    {
      title: "Typing Speed Test",
      description: "A web-based typing speed test application that allows users to test and improve their typing skills with real-time WPM calculation.",
      image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
      tags: ["HTML", "CSS", "JavaScript", "jQuery"],
      liveUrl: "https://typing-speed-check-sepia.vercel.app/",
      githubUrl: "https://github.com/YasaswiniBollineni/Typing-speed-check"
    },
    {
      title: "Wikipedia Search",
      description: "A search application that integrates with Wikipedia API to provide instant search results and article previews.",
      image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
      tags: ["HTML", "CSS", "JavaScript", "API"],
      liveUrl: "https://wikipedia-phi-seven.vercel.app/",
      githubUrl: "https://github.com/YasaswiniBollineni/wikipedia"
    },
    {
      title: "Food Order Website",
      description: "A responsive food ordering website with shopping cart functionality and order management system.",
      image: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
      tags: ["React", "Node.js", "MongoDB", "Express"],
      liveUrl: "https://food-ecru-six.vercel.app/",
      githubUrl: "https://github.com/YasaswiniBollineni/food"
    }
  ]

  return (
    <div className="projects">
      <div className="container">
        <div className="section">
          <h1 className="section-title">
            <span style={{ color: '#007bff' }}>Proj</span><span className="title-text">ects</span>
          </h1>
          
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Projects