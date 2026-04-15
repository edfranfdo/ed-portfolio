import { FaHeart } from 'react-icons/fa'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <a href="#hero" className="footer-logo">
          <span className="logo-bracket">&lt;</span>
          EF
          <span className="logo-bracket">/&gt;</span>
        </a>
        <p className="footer-text">
          Edward Francis Michael Fernando — Lead Mainframe Consultant
        </p>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} All rights reserved. Built with <FaHeart className="heart" /> and React.
        </p>
      </div>
    </footer>
  )
}

export default Footer
