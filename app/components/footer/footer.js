import Link from "next/link";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-star">✦</span>
            <span className="footer-logo-text">
              SINAG <span className="footer-logo-accent">Nursing Consultancy</span>
            </span>
          </div>
          <p className="footer-desc">
            Sinag is your all-in-one premium consultancy for OET, CGFNS, IQN &amp;
            OSCE, plus visa, ticket, and accommodation support in NZ.
          </p>
          <a href="mailto:info@sinagnursing.com" className="footer-email">
            <span className="footer-icon">✉</span> info@sinagnursing.com
          </a>
          <div className="footer-socials">
            <a href="#" className="footer-social" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="#" className="footer-social" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 8h2V4h-2a4 4 0 0 0-4 4v3H9v4h2v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1z" />
              </svg>
            </a>
            <a href="#" className="footer-social" aria-label="YouTube">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <path d="M10 9.5v5l5-2.5-5-2.5z" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Service</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Courses</h4>
          <ul className="footer-links">
            <li><Link href="/courses/iqn">IQN</Link></li>
            <li><Link href="/courses/oet">OET</Link></li>
            <li><Link href="/courses/osce">OSCE</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Get In Touch</h4>
          <ul className="footer-contact">
            <li>
              <span className="footer-icon">📞</span>
              <span>
                +64 21 000 0000<br />
                +64 22 000 0000<br />
                +91 97700 00000
              </span>
            </li>
            <li>
              <span className="footer-icon">📍</span>
              <span>Kottarakkara, Kollam, Kerala 691532</span>
            </li>
            <li>
              <span className="footer-icon">📍</span>
              <span>Middleton, Christchurch</span>
            </li>
            <li>
              <span className="footer-icon">📍</span>
              <span>Blockhouse Bay, Auckland 0600</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Sinag. All rights reserved.</p>
      </div>
    </footer>
  );
}
