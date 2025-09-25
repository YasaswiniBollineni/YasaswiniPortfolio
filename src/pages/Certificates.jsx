import CertificateCard from '../components/CertificateCard'
import '../styles/Certificates.css'
import certCloud from '../assets/Certificates-hackerrank/Google Cloud Computing Foundations_page-0001.jpg'
import certIot from '../assets/Certificates-hackerrank/iot_page-0001.jpg'
import certJava from '../assets/Certificates-hackerrank/java basic.png'
import certPython from '../assets/Certificates-hackerrank/python basic.png'
import certSql from '../assets/Certificates-hackerrank/sql basic.png'
import certRating from '../assets/Certificates-hackerrank/yasaswinib512-500 difficulty rating_page-0001.jpg'

const Certificates = () => {
  const certificates = [
    {
      title: "Google Cloud Computing Foundations",
      issuer: "HackerRank",
      date: "",
      image: certCloud
    },
    {
      title: "IoT Basics",
      issuer: "HackerRank",
      date: "",
      image: certIot
    },
    {
    title: "Python 500 Difficulty Rating",
      issuer: "Codechef",
      date: "",
      image: certRating
    },
    
    {
      title: "Python (Basic)",
      issuer: "HackerRank",
      date: "",
      image: certPython
    },
    {
      title: "SQL (Basic)",
      issuer: "HackerRank",
      date: "",
      image: certSql
    },
    {
      title: "Java (Basic)",
      issuer: "HackerRank",
      date: "",
      image: certJava
    }
      
  ]

  return (
    <div className="certificates">
      <div className="container">
        <div className="section">
          <h1 className="section-title">
            <span style={{ color: '#007bff' }}>Certif</span><span className="title-text">icates</span>
          </h1>
          
          <div className="certificates-grid">
            {certificates.map((certificate, index) => (
              <CertificateCard key={index} certificate={certificate} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Certificates