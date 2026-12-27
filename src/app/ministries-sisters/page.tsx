import type { Metadata } from "next";
import "@/styles/ministries-sisters.css";
import bulletinData from "@/data/bulletin-data.json";

export const metadata: Metadata = {
  title: "Sisters Ministry",
  description: "Sisters Ministry at Church of Christ, Lawanson — women growing together in Scripture, prayer, hospitality, and service.",
  keywords: "Sisters Ministry Church of Christ Lawanson, women's ministry Surulere",
  alternates: { canonical: "/ministries-sisters" },
  openGraph: {
    title: "Sisters Ministry | Church of Christ, Lawanson",
    description: "Sisters Ministry at Church of Christ, Lawanson — women growing together in Scripture, prayer, hospitality, and service.",
    url: "/ministries-sisters",
  },
  twitter: {
    title: "Sisters Ministry | Church of Christ, Lawanson",
    description: "Sisters Ministry at Church of Christ, Lawanson — women growing together in Scripture, prayer, hospitality, and service.",
  },
};

export default function Page() {
  const sistersWeek = bulletinData.weeklyClasses?.sistersClass;
  const sweeping = bulletinData.sweepingGroups || {
    activeGroups: [1],
    allActive: false,
    note: "Rotating sweeping duties every Saturday at 6:00 AM",
  };
  const activeSet = new Set(sweeping.activeGroups || []);
  return (
    <>
{/* Page Hero */}
    <section className="page-hero">
      <img src="/assets/Images/hero-sisters.jpg" className="page-hero-image" />
      <div className="page-hero-content">
        <h1>Sisters Ministry</h1>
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
        <h4>Active Sisters</h4>
      </div>
      <div className="identity-item-2">
        <p className="identity-label">Weekly Fellowship</p>
        <h2 className="identity-number-accent">Tuesdays</h2>
        <h4 className="identity-time">7:00 PM</h4>
      </div>
      <div className="identity-item-1">
        <p className="identity-label">Annual Retreat</p>
        <h2 className="identity-number">2026</h2>
        <h4>Coming Soon</h4>
      </div>
    </div>

    {/* Weekly & Monthly Sisters Schedule */}
    <section className="section">
      <div className="container">
        <div className="sisters-activity-schedule">
          <div className="ministry-overview">
            <div className="section-title-span">
              <h2>Sisters&apos; Class &amp; Monthly Activities</h2>
              <p className="section-subtitle-span">
                Deepen your understanding of the Word through interactive study
                and heartfelt discussion every Tuesday evening, alongside our
                monthly fellowship and sanctuary duties.
              </p>
            </div>
            <div className="year-schedule">
              <h3>Tuesdays</h3>
              <div className="schedule">
                {sistersWeek?.time || "7:00 PM - 8:00 PM"}
              </div>
            </div>
          </div>

          <div className="summaries-grid">
              {/* This Week (Auto-updated from Bulletin) */}
              <div className="summary-card summary-card-class1">
                <div className="summary-card-content">
                  <h3>This Week &mdash; Sisters&apos; Class</h3>
                  <span className="summary-age-label class-1">
                    {sistersWeek?.date || "This Tuesday"} &bull; {sistersWeek?.time || "7:00 PM - 8:00 PM"}
                  </span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        {sistersWeek?.programme ? (
                          <>
                            <h4>Programme:</h4>
                            <p>{sistersWeek.programme}</p>
                          </>
                        ) : null}
                        <h4>Moderator:</h4>
                        <p>{sistersWeek?.moderator || "TBA"}</p>
                        <h4>Leader:</h4>
                        <p>{sistersWeek?.leader || "TBA"}</p>
                        <h4>Opening Prayer:</h4>
                        <p>{sistersWeek?.openingPrayer || "TBA"}</p>
                        <h4>Closing Prayer:</h4>
                        <p>{sistersWeek?.closingPrayer || "TBA"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Monthly Sisters Meeting */}
              <div className="summary-card summary-card-class-constant">
                <div className="summary-card-content">
                  <h3>Monthly Sisters Meeting</h3>
                  <span className="summary-age-label class-constant">3rd Sunday of the Month</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Time:</h4>
                        <p>12:00 PM - 1:30 PM</p>
                      </div>

                      <div className="mini-header">
                        <h4>Focus:</h4>
                        <p>Discussions on the progress of the sisters, fellowship welfare, and ministry activities.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* In-Group Duties */}
              <div className="summary-card-class-grouping">
                <div className="summary-card-content">
                  <div>
                    <div className="sweeping-header-row">
                      <h3>In-Group Duties</h3>
                      {sweeping.allActive ? (
                        <span className="sweeping-status-pill sweeping-status-pill--all">
                          All Sisters Active
                        </span>
                      ) : (
                        <span className="sweeping-status-pill">
                          Group {sweeping.activeGroups.join(", ")} This Week
                        </span>
                      )}
                    </div>
                    <span className="summary-age-label class-constant">
                      {sweeping.note}
                    </span>
                    <div className="group-class">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((groupNum) => {
                        const isActive =
                          sweeping.allActive || activeSet.has(groupNum);
                        return (
                          <div
                            key={groupNum}
                            className={`grouping ${
                              isActive
                                ? "grouping--active"
                                : "grouping--inactive"
                            }`}
                          >
                            <div className="grouping-top">
                              <h4>Group {groupNum}</h4>
                              <span
                                className={`grouping-badge ${
                                  isActive
                                    ? "grouping-badge--active"
                                    : "grouping-badge--inactive"
                                }`}
                              >
                                {isActive ? "Active" : "Standby"}
                              </span>
                            </div>
                            <p>
                              {isActive
                                ? "Sweeping this Sat. 6:00 AM"
                                : "Not scheduled this week"}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>

    {/* Upcoming Events */}
    <div className="section">
      <div className="container">
        <div className="upcoming-events">
          <div className="summary-card summary-card--wide">
            <div className="summary-card-content--flex">
              <div className="summary-card-text">
                <span className="badge badge-primary">Upcoming Events</span>
                <h3>Sisters' Lectures</h3>
                <p className="description-white">
                  Join us for a transformative lecture designed to empower
                  and inspire women in their faith journey. Our minister's wife would be exposing and empowering us on how we ought to divinely align in every season of womanhood. 
                </p>
              </div>

              <img
                src="/assets/Images/sisters-lectures.png"
                alt="Sisters Lectures"
                className="summary-card-image summary-card-image--event"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Our Co-ordinators */}
    <section className="section">
      <div className="container">
        <div className="ministry-members">
          <div className="ministry-members-header">
            <h2 className="section-title">Meet Our Co-ordinators</h2>
            <p className="section-subtitle">
              Dedicated women serving with grace to lead our ministry closer to God's heart.
            </p>
          </div>

          <div className="ministry-members-cards">
              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">MO</div>
                <div className="ministry-member-info">
                  <h3>Sis. Mary Ogbu</h3>
                  <p>Ministry Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">IE</div>
                <div className="ministry-member-info">
                  <h3>Bro. Idongesit Essien</h3>
                  <p>Assistant Secretary</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">EI</div>
                <div className="ministry-member-info">
                  <h3>Bro. Emmanuel Ibok</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">AU</div>
                <div className="ministry-member-info">
                  <h3>Bro. Akan Udoh</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">AU</div>
                <div className="ministry-member-info">
                  <h3>Bro. Akan Udoh</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">AU</div>
                <div className="ministry-member-info">
                  <h3>Bro. Akan Udoh</h3>
                  <p>Member</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">AU</div>
                <div className="ministry-member-info">
                  <h3>Bro. Akan Udoh</h3>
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
            <h2>Join Our Sisterhood</h2>
            <p>
              Every woman has a place here. Whether you're new to the faith or
              have walked with God for decades, there's a seat at the table for
              you.
            </p>
            <div className="connect-btn">
              <a href="/contact" className="btn btn-light">Connect With Us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
