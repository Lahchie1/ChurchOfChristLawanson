import type { Metadata } from "next";
import "@/styles/ministries-children.css";

export const metadata: Metadata = {
  title: "Children's Ministry",
  description: "Children's Ministry at Church of Christ, Lawanson — nurturing young hearts in biblical faith through Sunday classes and activities.",
  keywords: "Children's Ministry Church of Christ Lawanson, Sunday school children Surulere",
  alternates: { canonical: "/ministries-children" },
  openGraph: {
    title: "Children's Ministry | Church of Christ, Lawanson",
    description: "Children's Ministry at Church of Christ, Lawanson — nurturing young hearts in biblical faith through Sunday classes and activities.",
    url: "/ministries-children",
  },
  twitter: {
    title: "Children's Ministry | Church of Christ, Lawanson",
    description: "Children's Ministry at Church of Christ, Lawanson — nurturing young hearts in biblical faith through Sunday classes and activities.",
  },
};

export default function Page() {
  return (
    <>
{/* Page Hero */}
  <section className="page-hero">
    <img src="/assets/Images/hero-children.jpg" className="page-hero-image" />
    <div className="page-hero-content">
      <h1>Children Ministry</h1>
      <p className="page-tagline">
        A joyful space where children are being taught.
      </p>
    </div>
  </section>

  {/* Identity Box */}
  <div className="identity-box">
    <div className="identity-item-1">
      <p className="identity-label">Community</p>
      <h2 className="identity-number">200+</h2>
      <h4>Active Sisters</h4>
    </div>
    <div className="identity-item-2">
      <p className="identity-label">Weekly Fellowship</p>
      <h2 className="identity-number-accent">Saturday</h2>
      <h4 className="identity-time">6:00 PM</h4>
    </div>
    <div className="identity-item-3">
      <p className="identity-label">2026</p>
      <h2 className="identity-number">Children Bible Quiz</h2>
      <h4>Coming Soon</h4>
    </div>
  </div>

  {/* Classes */}
  <section className="section" id="classes">
    <div className="container">
      <div className="classes">
        <div className="ministry-overview">
          <div className="section-title-span">
            <h2>Monthly Class Teachers</h2>
            <p className="section-subtitle-span">
              Age-appropriate learning journeys designed to build a solid
              foundation of biblical truth and character.
            </p>
          </div>

          <div className="year-schedule">
            <h3>March - April 2026</h3>
            <div className="schedule">9:00 PM - 9:50 AM</div>
          </div>
        </div>

        <div className="summaries-grid">
          {/* Class 1 */}
          <div className="summary-card summary-card-class1">
            <div className="summary-card-content">
              <h3>Class 1</h3>
              <span className="summary-age-label class-1">Ages 1 - 5</span>
              <p className="summary-description">
                Focusing on basic biblical concepts through music, sensory
                activities, and simple stories of God's creation.
              </p>

              <div className="summary-detail-list">
                <div className="activity-track">
                  <p><strong>Teachers:</strong></p>
                  <ul>
                    <li>Sis. Ime Williams</li>
                    <li>Sis. Ngozi Amanze</li>
                    <li>Sis. Hope Essien</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Class 2 */}
          <div className="summary-card summary-card-class2">
            <div className="summary-card-content">
              <h3>Class 2</h3>
              <span className="summary-age-label class-2">Ages 6 – 9</span>
              <p className="summary-description">
                Building core knowledge of scripture through dramatized
                stories, memory verses, and community-focused crafts.
              </p>

              <div className="summary-detail-list">
                <div className="activity-track">
                  <p><strong>Teachers:</strong></p>
                  <ul>
                    <li>Sis. Chinonso Udofia</li>
                    <li>Sis. Abasiama Archibong</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Class 3 */}
          <div className="summary-card summary-card-class3">
            <div className="summary-card-content">
              <h3>Class 3</h3>
              <span className="summary-age-label class-3">Ages 10 - 12</span>
              <p className="summary-description">
                Deepening faith with critical thinking, group discussions on
                biblical application, and leadership development skills.
              </p>

              <div className="summary-detail-list">
                <div className="activity-track">
                  <p><strong>Teachers:</strong></p>
                  <ul>
                    <li>Bro. Ambrose Bariledum</li>
                    <li>Bro. Godswill Ekanem</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Class 4 */}
          <div className="summary-card summary-card-class4">
            <div className="summary-card-content">
              <h3>Class 4</h3>
              <span className="summary-age-label class-4">Ages 13 - 15</span>
              <p className="summary-description">
                Deepening faith with critical thinking, group discussions on
                biblical application, and leadership development skills.
              </p>

              <div className="summary-detail-list">
                <div className="activity-track">
                  <p><strong>Teachers:</strong></p>
                  <ul>
                    <li>Bro. Jeremiah Esio</li>
                    <li>Bro. Ben Nwafor</li>
                    <li>Bro. Nelson Simeon</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Class 5 */}
          <div className="summary-card summary-card-class5">
            <div className="summary-card-content">
              <h3>Class 5</h3>
              <span className="summary-age-label class-5">Ages 16+</span>
              <p className="summary-description">
                Deepening faith with critical thinking, group discussions on
                biblical application, and leadership development skills.
              </p>

              <div className="summary-detail-list">
                <div className="activity-track">
                  <p><strong>Teachers:</strong></p>
                  <ul>
                    <li>Bro. Ugo Nwankwere</li>
                    <li>Bro. Omodiagbe Onuwagbagbe</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Class 6 */}
          <div className="summary-card summary-card-class6">
            <div className="summary-card-content">
              <h3>Class 6</h3>
              <span className="summary-age-label class-6">newly Baptized</span>
              <p className="summary-description">
                Deepening faith with critical thinking, group discussions on
                biblical application, and leadership development skills.
              </p>

              <div className="summary-detail-list">
                <div className="activity-track">
                  <p><strong>Teachers:</strong></p>
                  <ul>
                    <li>Bro. Idongesit Essien</li>
                    <li>Bro. Chiemela Eze</li>
                  </ul>
                </div>
              </div>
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
          <h2 className="section-title">Children's Ministry Highlights</h2>
        </div>

        <div className="gallery">
          <div className="gallery-card">
            <img src="/assets/Images/a-capella.png" alt="image of evangelism activity" className="gallery-image" />
          </div>
          <div className="gallery-card">
            <img src="/assets/Images/a-capella.png" alt="image of evangelism activity" className="gallery-image" />
          </div>
          <div className="gallery-card">
            <img src="/assets/Images/a-capella.png" alt="image of evangelism activity" className="gallery-image" />
          </div>
        </div>
        <div className="connect-btn">
          <a href="https://goldtechsolutions.pixieset.com/coclawnsonyouthweek2025/" className="btn btn-light">See More</a>
        </div>
      </div>
    </div>
  </section>

  <section className="section">
    <div className="container">
      <div className="ministry-members">
        <div className="ministry-members-header">
          <h2 className="section-title">Meet Our Members</h2>
          <p className="section-subtitle">
            Loving caregivers and teachers planting seeds of faith in young hearts with joy and dedication.
          </p>
        </div>

        <div className="ministry-members-cards">
          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">BN</div>
            <div className="ministry-member-info">
              <h3>Bro. Benjamin Nwafor</h3>
              <p>Children Co-ordinator</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">NS</div>
            <div className="ministry-member-info">
              <h3>Bro. Nelson Simeon</h3>
              <p>Co-ordinator</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">C3</div>
            <div className="ministry-member-info">
              <h3>Bro. Co-ordinator 3</h3>
              <p>Co-ordinator</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">C4</div>
            <div className="ministry-member-info">
              <h3>Bro. Co-ordinator 4</h3>
              <p>Co-ordinator</p>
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
          <h2>Every Child Matters</h2>
          <p>
            We believe in nurturing the faith of our youngest members in a
            safe, fun, and spiritually enriching environment. Bring your
            children to experience the love of God tailored just for them.
          </p>
          <div className="connect-btn">
            <a href="#enroll" className="btn btn-light">Register Your Child</a>
            <a href="/contact" className="btn btn-light">Contact Children's Ministry</a>
          </div>
        </div>
      </div>
    </div>
  </section>
    </>
  );
}
