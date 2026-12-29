import type { Metadata } from "next";
import "@/styles/ministries-singles.css";

export const metadata: Metadata = {
  title: "Singles Ministry",
  robots: { index: false, follow: false },
  description: "Singles Ministry at Church of Christ, Lawanson — encouraging Christian singles to grow in faith, purpose, and fellowship.",
  keywords: "Singles Ministry Church of Christ Lawanson, Christian singles fellowship Lagos",
  alternates: { canonical: "/ministries-singles" },
  openGraph: {
    title: "Singles Ministry | Church of Christ, Lawanson",
    description: "Singles Ministry at Church of Christ, Lawanson — encouraging Christian singles to grow in faith, purpose, and fellowship.",
    url: "/ministries-singles",
  },
  twitter: {
    title: "Singles Ministry | Church of Christ, Lawanson",
    description: "Singles Ministry at Church of Christ, Lawanson — encouraging Christian singles to grow in faith, purpose, and fellowship.",
  },
};

export default function Page() {
  return (
    <>
{/* Page Hero */}
    <section className="page-hero">
      <img src="/assets/Images/hero-singles.jpg" className="page-hero-image" />
      <div className="page-hero-content">
        <h1>Singles Ministry</h1>
        <p className="page-tagline">
          A community for single adults to grow, connect, and serve together.
        </p>
      </div>
    </section>

    {/* Ministry Overview */}
    <section className="section">
      <div className="container">
        <div className="singles-activity-schedule">
          <div className="ministry-overview">
            <div className="section-title-span">
              <h2>Singles Ministry</h2>
              <p className="section-subtitle-span">
                Our Singles Ministry offers fellowship, mentorship, and
                Bible-centered support for adults navigating faith, work, and
                relationships.
              </p>
            </div>
          </div>

          <div className="summaries-grid">
            <div className="summary-card summary-card-class1">
              <div className="summary-card-content">
                <h3>Bible Study</h3>
                <p>
                  Deep and honest conversations about scripture, personal
                  growth, and living with integrity as a single adult.
                </p>
              </div>
            </div>
            <div className="summary-card summary-card-class2">
              <div className="summary-card-content">
                <h3>Friendship & Fellowship</h3>
                <p>
                  Meaningful community gatherings, socials, and small groups
                  built around prayer, encouragement, and fun.
                </p>
              </div>
            </div>
            <div className="summary-card summary-card-class3">
              <div className="summary-card-content">
                <h3>Mentorship & Care</h3>
                <p>
                  One-on-one mentoring, career guidance, and spiritual support
                  to help you thrive in every season.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Events Section */}
    <section className="section">
      <div className="container">
        <div className="ministry-section">
          <div className="ministry-header">
            <h2>What to Expect</h2>
            <p>
              Practical faith, strategic connections, and real support for
              single adults ready to impact their world.
            </p>
          </div>

          <div className="ministry-body">
            <div className="summary-card summary-card-class4">
              <div className="ministry-photo-section">
                <img
                  src="/assets/Images/singles-meeting.png"
                  className="ministry-photo"
                  alt="Singles gathering"
                />
              </div>
              <div className="singles-card-content">
                <div className="brief-ministry-info">
                  <h2>Monthly Meeting</h2>
                  <p>
                    A moment of fellowship, open discussion, and connection
                    where single adults find belonging and encouragement.
                  </p>
                </div>
                <div className="connect-btn">
                  <a
                    href="#join"
                    className="btn btn-light"
                  >
                    Get more info
                  </a>
                </div>
              </div>
            </div>

            <div className="summary-card summary-card-class5">
              <div className="ministry-photo-section">
                <img
                  src="/assets/Images/singles-events.png"
                  className="ministry-photo"
                  alt="Service planning"
                />
              </div>
              <div className="singles-card-content">
                <div className="brief-ministry-info">
                  <h2>Events & Meetups</h2>
                  <p>
                    Attend upcoming singles events aimed at promoting marraiges
                    within the Churches of Christ.
                  </p>
                </div>
                <div className="connect-btn">
                  <a
                    href="/contact"
                    className="btn btn-accent"
                  >
                    Get more info
                  </a>
                </div>
              </div>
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
                <div className="ministry-member-avatar" aria-hidden="true">SD</div>
                <div className="ministry-member-info">
                  <h3>Bro. Singles Director</h3>
                  <p>Singles Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">AC</div>
                <div className="ministry-member-info">
                  <h3>Sis. A Co-ordinator</h3>
                  <p>Singles Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">BC</div>
                <div className="ministry-member-info">
                  <h3>Bro. B Co-ordinator</h3>
                  <p>Singles Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">SL</div>
                <div className="ministry-member-info">
                  <h3>Sis. Singles Leader</h3>
                  <p>Singles Co-ordinator</p>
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
            <h2 className="section-title">Singles Gallery</h2>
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
            <a
              href="https://goldtechsolutions.pixieset.com/coclawnsonyouthweek2025/"
              className="btn btn-light"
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
            <h2>Connect With Singles Co-ordinators</h2>
            <p>
              Have questions about our activities? Want to get involved? Reach
              out to our singles co-ordinators.
            </p>
          </div>
          <div className="connect-btn">
            <a href="#" className="btn btn-light">Contact Singles Co-ordinator</a>
            <a href="#" target="_blank" className="btn btn-outline">Join Group</a>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
