import type { Metadata } from "next";
import "@/styles/ministries-children.css";
import bulletinData from "@/data/bulletin-data.json";
import { getWatYear } from "@/lib/watTime";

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
  const currentYear = getWatYear();
  const teachersData = bulletinData.childrenClassTeachers;
  const classList = teachersData?.classes || [];
  const classDescriptions = [
    "Focusing on basic biblical concepts through songs, sensory activities, and simple stories of God's creation.",
    "Building core knowledge of scripture through dramatized stories, memory verses, and community-focused crafts.",
    "Deepening faith with critical thinking, group discussions on biblical application, and leadership development skills.",
    "Deepening faith with critical thinking, group discussions on biblical application, and leadership development skills.",
    "Deepening faith with critical thinking, group discussions on biblical application, and leadership development skills.",
    "Grounding new converts in foundational New Testament doctrine, Christian living, and spiritual growth.",
  ];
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
      <p className="identity-label">{currentYear}</p>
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
            <h3>{teachersData?.period || `Jan – Mar ${currentYear}`}</h3>
            <div className="schedule">9:00 PM - 9:50 AM</div>
          </div>
        </div>

        <div className="summaries-grid">
          {classList.map((cls, idx) => {
            const clsNum = (idx % 6) + 1;
            return (
              <div className={`summary-card summary-card-class${clsNum}`} key={`${cls.label}-${idx}`}>
                <div className="summary-card-content">
                  <h3>{cls.label}</h3>
                  <span className={`summary-age-label class-${clsNum}`}>{cls.ages}</span>
                  <p className="summary-description">
                    {classDescriptions[idx] || classDescriptions[2]}
                  </p>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <p><strong>Teachers:</strong></p>
                      <ul>
                        <li>{cls.teachers}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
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
              <p>Co-ordinator</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">NS</div>
            <div className="ministry-member-info">
              <h3>Bro. Nelson Simeon</h3>
              <p>Assistant Co-ordinator</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">JE</div>
            <div className="ministry-member-info">
              <h3>Bro. Jeremiah Esio</h3>
              <p>Assistant Co-ordinator</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">GE</div>
            <div className="ministry-member-info">
              <h3>Bro. Godswill Ekanem</h3>
              <p>Assistant Co-ordinator</p>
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
            <a
              href="https://wa.me/2348039125289"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              Contact Children's Ministry
              <img src="/assets/svgs/icons/whatsapp.svg" alt="" width={16} height={16} className="cta-icon" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
    </>
  );
}
