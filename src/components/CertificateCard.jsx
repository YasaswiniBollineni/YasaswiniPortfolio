import Card from './Card'
import './CertificateCard.css'

const CertificateCard = ({ certificate }) => {
  return (
    <Card className="certificate-card">
      <div className="certificate-image">
        <img src={certificate.image} alt={certificate.title} />
      </div>
      <div className="certificate-content">
        <h4>{certificate.title}</h4>
        <p className="issuer">{certificate.issuer}</p>
        <p className="date">{certificate.date}</p>
      </div>
    </Card>
  )
}

export default CertificateCard