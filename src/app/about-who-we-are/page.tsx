import type { Metadata } from "next";
import "@/styles/about-who-we-are.css";
import { getWatYear } from "@/lib/watTime";

export const metadata: Metadata = {
  title: "Who We Are",
  description: "Learn who we are at Church of Christ, Lawanson — Christians only, striving to restore simple New Testament Christianity in Ikate, Surulere, Lagos.",
  keywords: "About Church of Christ Lawanson, Non-denominational church Lagos, New Testament Christianity, Church of Christ mission",
  alternates: { canonical: "/about-who-we-are" },
  openGraph: {
    title: "Who We Are | Church of Christ, Lawanson",
    description: "Learn who we are at Church of Christ, Lawanson — Christians only, striving to restore simple New Testament Christianity in Ikate, Surulere, Lagos.",
    url: "/about-who-we-are",
  },
  twitter: {
    title: "Who We Are | Church of Christ, Lawanson",
    description: "Learn who we are at Church of Christ, Lawanson — Christians only, striving to restore simple New Testament Christianity in Ikate, Surulere, Lagos.",
  },
};

export default function Page() {
  return (
    <>
{/* Page Hero */}
  <section className="page-hero">
    <img src="/assets/Images/hero-who-we-are.png" alt="Open Bible on wooden pew in warm sanctuary light" className="page-hero-image" />
    <div className="page-hero-content">
      <h1>Who We Are</h1>
      <p className="page-tagline">
        The Pillar and Ground of the Truth &ndash; 1 Timothy 3:15
      </p>
    </div>
  </section>

  {/* Identity Section */}
  <section className="identity-section">
    <div className="container">
      <div className="identity-box">
        <div className="identity-item-1">
          <p>Our Motto</p>
          <h2>"The Pillar and Ground of the Truth"</h2>
          <h4 className="verses">1 Timothy 3:15</h4>
        </div>
        <div className="identity-item-2">
          <p>{getWatYear()} Theme</p>
          <h2><strong>THE TRANSFORMED LIFE</strong></h2>
          <h4>Rom. 12:1-2 | 2 Cor. 3:18 | Col. 3:1-17 | Phil. 2:5-11</h4>
        </div>
      </div>
    </div>
  </section>

  {/* Main Content */}
  <section className="section">
    <div className="container">
      <div className="about-card">
        <div className="about-left">
          <img src="/assets/Images/about-us.png?v=2" alt="Congregation gathered in worship at Church of Christ, Lawanson" className="about-image" />
        </div>
        <div className="mission-statement">
          <div className="mission-statement-major-info">
            <h2>Who We Are</h2>
            <p>
              We are the Church of Christ. Our identity, existence and purpose
              as the Lord's church is found in Jesus Christ as revealed in the
              scriptures.
            </p>
            <p>
              Our congregation is committed to following the Bible as our only
              authority in all matters of faith and practice. We seek to be
              nothing more and nothing less than the church described in the
              New Testament.
            </p>
          </div>
          <div className="additional-info">
            <div className="info-content">
              <img src="/assets/svgs/icons/church.svg" className="info-content-image" />
              <h4>Non-Denominational</h4>
              <p>
                Wearing no other name but Christ, seeking unity through the
                Word rather than traditions.
              </p>
            </div>

            <div className="info-content">
              <img src="/assets/svgs/icons/church.svg" className="info-content-image" />
              <h4>Our Mission</h4>
              <p>To preach the gospel, love God and love one another.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Enquiry Section */}
  <section className="enquiry-section" id="enquiry">
    <div className="enquiry-wrapper">
      <div className="enquiry-info">
        <h2>Visit Us</h2>
        <p className="enquiry-subtitle">
          We would love to welcome you to any of our services. Come and
          experience true fellowship and worship in spirit and truth.
        </p>

        <div className="contact-details">
          <div className="contact-item">
            <span className="contact-icon"><img src="/assets/svgs/icons/location-pin.svg" alt="location"
                className="icons" /></span>
            <div>
              <h4>Visit Us</h4>
              <p>9/11 Odubiyi Street, Ikate<br />Surulere, Lagos, Nigeria</p>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon"><img src="/assets/svgs/icons/phone.svg" alt="call" className="icons" /></span>
            <div>
              <h4>Service Times</h4>
              <div>
                <h5>Sunday Service:</h5>
                <p>8:45 AM - 12:00 PM</p>
              </div>
              <div>
                <h5>Wednesday Bible Class:</h5>
                <p>6:30 PM - 8:00 PM</p>
              </div>
            </div>
          </div>
          <button type="submit" className="submit-btn">
            <a href="https://maps.google.com/?q=9/11+Odubiyi+Street+Ikate+Surulere+Lagos" className="direction-link">
              <span className="btn-text">Get Directions</span>
            </a>
          </button>
        </div>
      </div>

      <div className="map-container">
        <iframe src="https://www.google.com/maps?q=9/11%20Odubiyi%20Street%20Ikate%20Surulere%20Lagos&output=embed"
          width="100%" height="100%" style={{ border: "0" }} allowFullScreen loading="lazy">
        </iframe>
      </div>
    </div>
  </section>
    </>
  );
}
