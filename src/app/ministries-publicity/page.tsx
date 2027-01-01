import type { Metadata } from "next";
import "@/styles/ministries-publicity.css";
import PublicitySignupForm from "@/components/PublicitySignupForm";

export const metadata: Metadata = {
  title: "Publicity Ministry",
  description: "Publicity Ministry at Church of Christ, Lawanson — sharing the gospel and church updates through digital media and livestreaming.",
  keywords: "Publicity Ministry Church of Christ Lawanson, church media, livestreaming",
  alternates: { canonical: "/ministries-publicity" },
  openGraph: {
    title: "Publicity Ministry | Church of Christ, Lawanson",
    description: "Publicity Ministry at Church of Christ, Lawanson — sharing the gospel and church updates through digital media and livestreaming.",
    url: "/ministries-publicity",
  },
  twitter: {
    title: "Publicity Ministry | Church of Christ, Lawanson",
    description: "Publicity Ministry at Church of Christ, Lawanson — sharing the gospel and church updates through digital media and livestreaming.",
  },
};

export default function Page() {
  return (
    <>
{/* Page Hero */}
    <section className="page-hero">
      <img src="/assets/Images/hero-publicity.jpg" className="page-hero-image" />
      <div className="page-hero-content">
        <h1>Publicity Ministry</h1>
        <p className="page-tagline">
          The Publicity Ministry is dedicated to sharing the gospel through
          high-fidelity media, digital storytelling, and seamless live
          broadcasts.
        </p>
      </div>
    </section>

    {/* Media Services */}
    <section className="section">
      <div className="container">
        <div className="media-services">
          <div className="ministry-overview">
            <div className="section-title-span">
              <h2>Our Media Services</h2>
            </div>
            <div className="description-schedule">
              <p className="section-subtitle-span">
                We leverage modern technology to ensure the message of Christ
                reaches every corner of the digital world with excellence.
              </p>
            </div>
          </div>

          <div className="summaries-grid">
            {/* Live Broadcast */}
            <div className="summary-card summary-card--wide">
              <img
                src="/assets/Images/live-broadcast.png"
                alt="Media Control Room"
                className="summary-card-image summary-card-image--tall"
              />
              <div className="summary-card-content summary-card-content--large">
                <div className="card-header-column">
                  <h3>Live Broadcast</h3>
                  <p>
                    Multi-camera HD streaming of every service to YouTube,
                    Facebook, and our website, reaching hundreds globally.
                  </p>
                </div>
              </div>
            </div>

            {/* Social Engagement */}
            <div className="summary-card summary-card--primary">
              <img
                src="/assets/Images/social-engagement.png"
                alt="Social Engagement"
                className="summary-card-image summary-card-image--tall"
              />
              <div className="summary-card-content">
                <h3>Social Engagement</h3>
                <p>
                  Connecting with our community 24/7 through curated spiritual
                  content and updates across all platforms.
                </p>
              </div>
            </div>

            {/* Digital Content */}
            <div className="summary-card">
              <img
                src="/assets/Images/digital-content.png"
                alt="Digital Content"
                className="summary-card-image summary-card-image--tall"
              />
              <div className="summary-card-content">
                <h3>Digital Content</h3>
                <p>
                  Short-form videos, sermon highlights, and digital devotionals
                  produced weekly for online engagement.
                </p>
              </div>
            </div>

            {/* Visual Identity */}
            <div className="summary-card summary-card--wide">
              <img
                src="/assets/Images/visual-identity.png"
                alt="Visual Identity"
                className="summary-card-image summary-card-image--tall"
              />
              <div className="summary-card-content">
                <h3>Visual Identity</h3>
                <p>
                  Crafting the visual narrative of Lawanson Church through
                  professional branding, print media, and screen graphics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Recruitment Section */}
    <section className="section">
      <div className="container">
        <div className="recruitment-panel">
          <div className="recruitment-copy">
            <h2 className="recruitment-title">Your Talents Have a Home Here</h2>
            <p className="recruitment-text">
              Are you a photographer, videographer, graphic designer, or social
              media enthusiast? Join the Publicity Ministry and help us build a
              Digital Sanctuary for the next generation.
            </p>

            <div className="benefit-list">
              <div className="benefit-item">
                <span className="benefit-icon">✓</span>
                <span>Training Provided</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">✓</span>
                <span>Modern Equipment</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">✓</span>
                <span>Impactful Mission</span>
              </div>
            </div>
          </div>

          <div className="recruitment-side">
            <PublicitySignupForm />
          </div>
        </div>
      </div>
    </section>

    {/* Publicity Ministry Members */}
    <section className="section">
      <div className="container">
        <div className="ministry-members">
          <div className="ministry-members-header">
            <h2 className="section-title">Meet Our Members</h2>
            <p className="section-subtitle">
              Creative communicators crafting compelling stories that showcase God's work in our community.
            </p>
          </div>

                    <div className="ministry-members-cards">
              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">UE</div>
                <div className="ministry-member-info">
                  <h3>Bro. Udo'bong Eka</h3>
                  <p>Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">IU</div>
                <div className="ministry-member-info">
                  <h3>Bro. Ifiok Udofia</h3>
                  <p>Assistant Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">JC</div>
                <div className="ministry-member-info">
                  <h3>Bro. Josiah Chikwendu</h3>
                  <p>Assistant Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">EE</div>
                <div className="ministry-member-info">
                  <h3>Bro. Etiene Essenoh</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">AO</div>
                <div className="ministry-member-info">
                  <h3>Bro. Augustine Ogbu</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">NE</div>
                <div className="ministry-member-info">
                  <h3>Bro. Nnonso Essenoh</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">TS</div>
                <div className="ministry-member-info">
                  <h3>Bro. Timothy Stephen</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">UA</div>
                <div className="ministry-member-info">
                  <h3>Bro. Uche Amanze</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">EI</div>
                <div className="ministry-member-info">
                  <h3>Bro. Emmanuel Igbeyi</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">AJ</div>
                <div className="ministry-member-info">
                  <h3>Sis. Aniefiok Joseph</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">GA</div>
                <div className="ministry-member-info">
                  <h3>Bro. Godswill Archibong</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">SU</div>
                <div className="ministry-member-info">
                  <h3>Bro. Samuel Uguobi</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">IO</div>
                <div className="ministry-member-info">
                  <h3>Israel Ogbu</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">PW</div>
                <div className="ministry-member-info">
                  <h3>Bro. Providence Willie</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">EE</div>
                <div className="ministry-member-info">
                  <h3>Bro. Ernest Etim</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">IE</div>
                <div className="ministry-member-info">
                  <h3>Bro. Ime Etim</h3>
                  <p>Member</p>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>

    {/* Connect CTA */}
    <section className="section">
      <div className="container">
        <div className="connect">
          <div className="connect-info">
            <h2>Connect With Us Online</h2>
            <p>
              Follow our social media channels for daily inspiration, live
              updates, and behind-the-scenes content from the Publicity
              Ministry.
            </p>
            <div className="connect-btn">
              <a
                href="https://www.youtube.com/@coclawanson"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light"
              >
                <img
                  src="/assets/svgs/icons/youtube.svg"
                  alt=""
                  className="connect-icons-white"
                />
                YouTube Channel
              </a>
              <a
                href="https://www.facebook.com/lawansoncoc"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <img
                  src="/assets/svgs/icons/facebook.svg"
                  alt=""
                  className="connect-icons-primary"
                />
                Facebook Page
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
