import './Footer.css'

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer__inner">
        <h2>Visit the Studio</h2>
        <p className="footer__line">hello@yaelmadjar.com</p>
        <p className="footer__line footer__line--muted">By appointment &middot; Placeholder City</p>
        <div className="footer__social">
          <a href="#top">Instagram</a>
          <a href="#top">LinkedIn</a>
          <a href="#top">CV</a>
        </div>
      </div>
      <p className="footer__copy">&copy; {new Date().getFullYear()} Yael Madjar. All rights reserved.</p>
    </footer>
  )
}
