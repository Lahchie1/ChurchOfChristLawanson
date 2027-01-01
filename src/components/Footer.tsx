import Link from "next/link";
import { getWatYear } from "@/lib/watTime";

export default function Footer() {
  const watYear = getWatYear();
  return (
    <footer className="footer">
      <img src="/assets/Images/footer.png" className="footer-image" alt="" />
      <div className="footer-container">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img
                src="/assets/svgs/complete-logo-h-2.svg"
                alt="Church of Christ, Lawanson Logo"
                className="footer-logo"
              />
              <p className="footer-motto">
                The Pillar and Ground of the Truth
                <br />1 Timothy 3:15
              </p>
              <div className="footer-socials" aria-label="Social Media Links">
                <a
                  href="https://www.facebook.com/lawansoncoc"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="footer-social-link"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
                    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/coclawanson/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="footer-social-link"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm8.9 2.35a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@coclawanson"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="footer-social-link"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
                    <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="footer-contact">
              <h4>Contact Us</h4>
              <p>
                9/11 Odubiyi Street, Ikate, Surulere
                <br />
                Lagos, Nigeria
              </p>
              <p>Email: coclawanson@yahoo.com</p>
              <p>Phone: 08069553181 | 07014950046 | 07049172845</p>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <Link href="/about-who-we-are">About Us</Link>
                </li>
                <li>
                  <Link href="/worship">Worship Times</Link>
                </li>
                <li>
                  <Link href="/announcements">Announcements</Link>
                </li>
                <li>
                  <Link href="/give">Give Online</Link>
                </li>
              </ul>
            </div>
            <div className="footer-stream">
              <h4>Watch Live</h4>
              <p>Join us every Sunday for live streaming</p>
              <a
                href="https://www.youtube.com/@coclawanson"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                <img src="/assets/svgs/icons/youtube.svg" alt="" width={18} height={18} className="cta-icon" />
                YouTube Channel
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {watYear} Church of Christ, Lawanson. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
