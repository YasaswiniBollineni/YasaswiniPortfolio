import { useState } from 'react'
import { Send, MapPin, Phone, Mail } from 'lucide-react'
import Card from '../components/Card'
import '../styles/Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: '355f7104-3f57-410f-a49f-4e78ec5e0d4a',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          botcheck: false
        })
      })
      
      const result = await response.json()
      
      if (result.success) {
        alert('Thank you for your message! I will get back to you soon.')
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        })
      } else {
        alert('There was an error sending your message. Please try again.')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error sending your message. Please try again.')
    }
  }

  return (
    <div className="contact">
      <div className="container">
        <div className="section">
          <h1 className="section-title">
            <span style={{ color: '#007bff' }}>Get</span> <span className="title-text">in Touch</span>
          </h1>
          
          <div className="contact-content">
            <div className="contact-info">
              <Card className="contact-info-card">
                <h3>
                  <span style={{ color: '#007bff' }}>Let's</span> <span className="title-text">Connect</span>
                </h3>
                <p>Feel free to reach out for collaborations, opportunities, or just to say hello!</p>
                
                <div className="contact-details">
                  <div className="contact-item">
                    <Mail className="contact-icon" />
                    <div>
                      <h4>Email</h4>
                      <p>yasaswinibollineni25@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="contact-item">
                    <Phone className="contact-icon" />
                    <div>
                      <h4>Phone</h4>
                      <p>+91 8247626375</p>
                    </div>
                  </div>
                  
                  <div className="contact-item">
                    <MapPin className="contact-icon" />
                    <div>
                      <h4>Location</h4>
                      <p>India</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="contact-form">
              <Card>
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="subject">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="6"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-primary submit-btn">
                    <Send size={20} />
                    Send Message
                  </button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact