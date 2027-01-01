import type { Metadata } from "next";
import "@/styles/ministries-youth.css";
import bulletinData from "@/data/bulletin-data.json";
import { getWatYear } from "@/lib/watTime";

export const metadata: Metadata = {
  title: "Youth Ministry",
  description: "Youth Ministry at Church of Christ, Lawanson — equipping young believers to walk boldly in Christ.",
  keywords: "Youth Ministry Church of Christ Lawanson, Christian youth fellowship Lagos",
  alternates: { canonical: "/ministries-youth" },
  openGraph: {
    title: "Youth Ministry | Church of Christ, Lawanson",
    description: "Youth Ministry at Church of Christ, Lawanson — equipping young believers to walk boldly in Christ.",
    url: "/ministries-youth",
  },
  twitter: {
    title: "Youth Ministry | Church of Christ, Lawanson",
    description: "Youth Ministry at Church of Christ, Lawanson — equipping young believers to walk boldly in Christ.",
  },
};

export default function Page() {
  const youthWeek = bulletinData.weeklyClasses?.youthClass;
  const youthEvents = bulletinData.youthEvents || [];
  const currentYear = getWatYear();
  const youthGroupJoinUrl =
    "https://wa.me/2348024145384?text=" +
    encodeURIComponent(
      "Hello! I would like to join the Youth Ministry WhatsApp group at Church of Christ, Lawanson."
    );
  return (
    <>
{/* Page Hero */}
    <section className="page-hero">
      <img src="/assets/Images/hero-youth.jpg" className="page-hero-image" />
      <div className="page-hero-content">
        <h1>Youth Ministry</h1>
        <p className="page-tagline">
          Join a community where faith meets culture. We are building a
          foundation of truth while navigating the modern world together.
        </p>
      </div>
    </section>

    {/* Identity Box */}
    <div className="identity-box">
      <div className="identity-item-1">
        <p className="identity-label">Community</p>
        <h2 className="identity-number">200+</h2>
        <h4>Active Youth</h4>
      </div>
      <div className="identity-item-2">
        <p className="identity-label">Weekly Fellowship</p>
        <h2 className="identity-number-accent">Fridays</h2>
        <h4 className="identity-time">7:00 PM</h4>
      </div>
      <div className="identity-item-1">
        <p className="identity-label">{currentYear}</p>
        <h2 className="identity-number">Youth Week</h2>
        <h4>Coming Soon</h4>
      </div>
    </div>

    {/* Youth Activity Schedule */}
    <section className="section">
      <div className="container">
        <div className="youth-activity-schedule">
          <div className="ministry-overview">
            <div className="section-title-span">
              <h2>Youth Class &amp; Monthly Activities</h2>
              <p className="section-subtitle-span">We offer engaging weekly classes that address the real-life challenges young
                people face today, all through the lens of Scripture.
              </p>
            </div>
            <div className="year-schedule">
              <h3>Fridays</h3>
              <div className="schedule">
                {youthWeek?.time || "7:00 PM - 8:30 PM"}
              </div>
            </div>
          </div>

          <div className="summaries-grid">
              {/* This Week (Auto-updated from Bulletin) */}
              <div className="summary-card summary-card-class1">
                <div className="summary-card-content">
                  <h3>This Week &mdash; Youth Class</h3>
                  <span className="summary-age-label class-1">
                    {youthWeek?.date || "This Friday"} &bull; {youthWeek?.time || "7:00 PM - 8:30 PM"}
                  </span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Programme:</h4>
                        <p>{youthWeek?.programme || "Weekly Youth Class"}</p>
                      </div>

                      <div className="mini-header">
                        <h4>Moderator:</h4>
                        <p>{youthWeek?.moderator || "TBA"}</p>
                        <h4>Song Leader:</h4>
                        <p>{youthWeek?.songLeader || "TBA"}</p>
                        <h4>Usher:</h4>
                        <p>{youthWeek?.usher || "TBA"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Youth Meeting */}
              <div className="summary-card summary-card-class-constant summary-card--primary">
                <div className="summary-card-content">
                  <h3>Monthly Youth Meeting</h3>
                  <span className="summary-age-label class-constant">Last Sunday of the Month</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Time:</h4>
                        <p>12:00 PM - 1:30 PM</p>
                      </div>

                      <div className="mini-header">
                        <p>Discussions on the progress of the youths and its activities</p>
                        <h4>Details:</h4>
                        <p>Check youth group for details.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      
    </section>

    {/* Feature Grid */}
    <section className="section">
      <div className="container">
        <div className="feature-grid feature-grid--bento">
          {/* Ongoing Campaign (hidden until new mentorship info is available) */}
          <div className="summary-card mentored-card" hidden style={{ display: "none" }}>
            <div className="summary-card-content card-content-large">
              <div className="card-header-flex">
                <div className="content-header">
                  <div className="duration-track">
                    <div className="card-icon-row">
                      <span className="card-time">6 months</span>
                    </div>
                    <div className="active-duration">
                      <p className="mentoring-month">Mar</p>
                      <p className="mentoring-month ongoing-mentorship">Apr</p>
                      <p className="mentoring-month not-nentored">May</p>
                      <p className="mentoring-month not-nentored">Jun</p>
                      <p className="mentoring-month not-nentored">Jul</p>
                      <p className="mentoring-month not-nentored">Aug</p>
                    </div>
                  </div>

                  <div>
                    <h3>Mentored To Greatness</h3>
                    <p>
                      Actualizing the desired ability and strength through a dedicated mentor who God has
                      blessed to show you the pathway and ensure your rapid development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="card-image">
              <img
                src="/assets/Images/mentorship.png"
                alt="Teen Bible Study"
                className="summary-card-image card-image-tall"
              />
            </div>
            
          </div>

          {/* Side Cards / Bento Grid */}
          <div className="side-cards side-cards--bento">
            {/* Upcoming Events (auto-updated from bulletin, duplicated if >1) */}
            {(youthEvents.length > 0
              ? youthEvents
              : [
                  {
                    title: "Youth Lectures, COC Aguda",
                    schedule: "Upcoming Bulletin Notice",
                    description:
                      "Be a part of the youth lectures happening in Church of Christ, Aguda. Don't miss out.",
                  },
                ]
            ).map((ev, idx) => (
              <div className="summary-card mid-week-card" key={`${ev.title}-${idx}`}>
                <div className="summary-card-content card-content-full">
                  <div>
                    <h3>Upcoming event</h3>
                    <h4>{ev.title}</h4>
                    <p className="card-schedule">{ev.schedule}</p>
                    <p>{ev.description}</p>
                  </div>
                  <a href="/announcements" className="summary-link learn-more-link">
                    LEARN MORE →
                  </a>
                </div>
              </div>
            ))}

            {/* WhatsApp */}
            <div className="summary-card whatsapp-card">
              <div className="summary-card-content card-content-full whatsapp-content">
                <div>
                  <h3 className="whatsapp-title">Join Group</h3>
                  <p className="whatsapp-description">
                    The conversation never stops. Connect with the youth
                    community 24/7.
                  </p>
                </div>
                <a
                  href={youthGroupJoinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary whatsapp-btn"
                >
                  Join Now!
                  <img src="/assets/svgs/icons/whatsapp.svg" alt="" width={16} height={16} className="cta-icon" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Journey Section */}
    <section className="section">
      <div className="container">
        <div className="journey-section">
          <div className="journey-grid">
            {/* Content */}
            <div>
              <h2 className="section-title journey-title">
                Your faith is a journey, not a destination.
              </h2>
              <p className="journey-description">
                We believe that being a young Christian is about more than just
                attending a service. It's about finding your voice, serving your
                community, and growing in wisdom.
              </p>

              <div className="journey-features">
                <div className="feature-item">
                  <div className="bullet-item">
                    <img src="/assets/svgs/icons/check.svg" className="bullet-icon" />
                    <div className="mini-header">
                      <h4 className="feature-title">Radical Leadership</h4>
                      <p className="feature-description">
                        We train young people to lead today, not tomorrow.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="feature-item">
                  <div className="bullet-item">
                    <img src="/assets/svgs/icons/check.svg" className="bullet-icon" />
                    <div className="mini-header">
                      <h4 className="feature-title">Authentic Community</h4>
                      <p className="feature-description">
                        A place where you can bring your doubts and questions.
                      </p>
                    </div>
                    
                  </div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="journey-image-container">
              <div className="image-bg"></div>
              <img
                src="/assets/Images/faith-journey.png"
                alt="Youth Activity"
                className="journey-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Youth Co-ordinators */}
    <section className="section">
      <div className="container">
        <div className="ministry-members">
          <div className="ministry-members-header">
            <h2 className="section-title">Meet Our Co-ordinators</h2>
            <p className="section-subtitle">
              Dynamic young leaders mentoring the next generation with faith, fun, and purpose.
            </p>
          </div>

          <div className="ministry-members-cards">
              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">NS</div>
                <div className="ministry-member-info">
                  <h3>Bro. Nelson Simeon</h3>
                  <p>Youth Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">IU</div>
                <div className="ministry-member-info">
                  <h3>Bro. Ifiok Udofia</h3>
                  <p>Youth Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">BN</div>
                <div className="ministry-member-info">
                  <h3>Bro. Benjamin N.</h3>
                  <p>Youth Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">TM</div>
                <div className="ministry-member-info">
                  <h3>Bro. Temisa M.</h3>
                  <p>Youth Co-ordinator</p>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>

    {/* Gallery */}
    <section className="section" hidden style={{ display: "none" }}>
      <div className="container">
        <div className="gallery-section">
          <div className="gallery-header">
            <h2 className="section-title">Youth Week 2025 Gallery</h2>
          </div>

          <div className="gallery">
            <div className="gallery-card">
              <img
                src="/assets/Images/a-capella.png"
                alt="image of evangelism activity"
                className="gallery-image"
              />
            </div>
            <div className="gallery-card">
              <img
                src="/assets/Images/a-capella.png"
                alt="image of evangelism activity"
                className="gallery-image"
              />
            </div>
            <div className="gallery-card">
              <img
                src="/assets/Images/a-capella.png"
                alt="image of evangelism activity"
                className="gallery-image"
              />
            </div>
          </div>
          <div className="connect-btn">
            <a href="https://goldtechsolutions.pixieset.com/coclawnsonyouthweek2025/" className="btn btn-light"
              >See More</a
            >
          </div>
        </div>
      </div>
    </section>

    {/* Connect CTA */}
    <section className="section">
      <div className="container">
        <div className="connect">
          <div className="connect-info">
            <h2>Connect With Youth Leaders</h2>
            <p>
              Have questions about our programs? Want to get involved? Reach out
              to our youth co-ordinators.
            </p>
          </div>
          <div className="connect-btn">
            <a
              href="https://wa.me/2348024145384"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              Contact Youth Leader
              <img src="/assets/svgs/icons/whatsapp.svg" alt="" width={16} height={16} className="cta-icon" />
            </a>
            <a
              href={youthGroupJoinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Join Group
              <img src="/assets/svgs/icons/whatsapp.svg" alt="" width={16} height={16} className="cta-icon" />
            </a>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
