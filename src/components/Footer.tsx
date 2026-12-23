import Link from "next/link";

export default function Footer() {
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
                YouTube Channel
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Church of Christ, Lawanson. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
