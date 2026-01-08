import { Link } from "react-router-dom"
import "../components/styles.css"

function ContectUs() {
  return (
    <div>
      <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about" state={{course:"CSE"}}>About</Link>
        <Link to="/ContectUs">ContectUs</Link>
        <br></br>
        
        </div>
      <div className="contact-container">
      {/* Header */}
      <header className="contact-header">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Let’s get in touch!</p>
      </header>

      {/* Content */}
      <div className="contact-content">
        {/* Contact Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Feel free to reach out to us anytime.</p>

          <div className="info-item">
            <span>📍</span>
            <p>Hyderabad, India</p>
          </div>
          <div className="info-item">
            <span>📧</span>
            <p>support@example.com</p>
          </div>
          <div className="info-item">
            <span>📞</span>
            <p>+91 98765 43210</p>
          </div>

          <Link to="/" className="back-link">← Back to Home</Link>
        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Message</h2>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>

    </div>
    </div>
  )
}

export default ContectUs
