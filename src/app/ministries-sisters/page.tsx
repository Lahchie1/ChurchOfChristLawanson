import type { Metadata } from "next";
import "@/styles/ministries-sisters.css";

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

    {/* Weekly Sisters Schedule */}
    <section className="section">
      <div className="container">
        <div className="sisters-activity-schedule">
          <div className="ministry-overview">
            <div className="section-title-span">
              <h2>Weekly Sisters Class</h2>
              <p className="section-subtitle-span">
                Deepen your understanding of the Word through interactive study
                and heartfelt discussion every Tuesday evening.
              </p>
            </div>
            <div className="year-schedule">
              <h3>April 2026</h3>
              <div className="schedule">
                7:00 PM - 8:00 PM
              </div>
            </div>
          </div>

          <div className="summaries-grid">
              {/* Week 1 */}
              <div className="summary-card summary-card-class1">
                <div className="summary-card-content">
                  <h3>Week 1</h3>
                  <span className="summary-age-label class-1">7th April 2026</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Moderator:</h4>
                        <p>Sis. Elizabeth Bassey</p>
                        <h4>Leader:</h4>
                        <p>Sis. Chisom Otuya</p>
                        <h4>Opening Prayer:</h4>
                        <p>Sis. Grace Edim</p>
                        <h4>Closing Prayer:</h4>
                        <p>Sis. Immaculata Willie</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Week 2 */}
              <div className="summary-card summary-card-class2">
                <div className="summary-card-content">
                  <h3>Week 2</h3>
                  <span className="summary-age-label class-2">10th April 2026</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Moderator:</h4>
                        <p>Sis. Elizabeth Bassey</p>
                        <h4>Leader:</h4>
                        <p>Sis. Chisom Otuya</p>
                        <h4>Opening Prayer:</h4>
                        <p>Sis. Grace Edim</p>
                        <h4>Closing Prayer:</h4>
                        <p>Sis. Immaculata Willie</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Week 3 */}
              <div className="summary-card summary-card-class3">
                <div className="summary-card-content">
                  <h3>Week 3</h3>
                  <span className="summary-age-label class-3">17th April 2026</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Moderator:</h4>
                        <p>Sis. Elizabeth Bassey</p>
                        <h4>Leader:</h4>
                        <p>Sis. Chisom Otuya</p>
                        <h4>Opening Prayer:</h4>
                        <p>Sis. Grace Edim</p>
                        <h4>Closing Prayer:</h4>
                        <p>Sis. Immaculata Willie</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Week 4 */}
              <div className="summary-card summary-card-class4">
                <div className="summary-card-content">
                  <h3>Week 4</h3>
                  <span className="summary-age-label class-4">24th April 2026</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Moderator:</h4>
                        <p>Sis. Elizabeth Bassey</p>
                        <h4>Leader:</h4>
                        <p>Sis. Chisom Otuya</p>
                        <h4>Opening Prayer:</h4>
                        <p>Sis. Grace Edim</p>
                        <h4>Closing Prayer:</h4>
                        <p>Sis. Immaculata Willie</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sisters Meeting */}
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
                        <p>Discussions on the progress of the sisters and its activities</p>
                        <h4>Moderator:</h4>
                        <p>Sis. Elizabeth Bassey</p>
                        <h4>Leader:</h4>
                        <p>Sis. Chisom Otuya</p>
                        <h4>Opening Prayer:</h4>
                        <p>Sis. Grace Edim</p>
                        <h4>Closing Prayer:</h4>
                        <p>Sis. Immaculata Willie</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Other Activities */}
              <div className="summary-card-class-grouping">
                <div className="summary-card-content">
                  <div>
                    <h3>In-Group Duties</h3>
                    <span className="summary-age-label class-constant">Rotating sweeping duties every Saturday at 6:00 AM</span>
                    <div className="group-class">
                      <div className="grouping actioned">
                        <h4>Group 1</h4>
                        <p>March 7th</p>
                      </div>
                      <div className="grouping actioned">
                        <h4>Group 2</h4>
                        <p>March 14th</p>
                      </div>
                      <div className="grouping actioned">
                        <h4>Group 3</h4>
                        <p>March 21st</p>
                      </div>
                      <div className="grouping actioned">
                        <h4>Group 4</h4>
                        <p>March 28th</p>
                      </div>
                      <div className="grouping actioned">
                        <h4>Group 5</h4>
                        <p>April 4th</p>
                      </div>
                      <div className="grouping actioned">
                        <h4>Group 6</h4>
                        <p>April 11th</p>
                      </div>
                      <div className="grouping next-actioned">
                        <h4>Group 7</h4>
                        <p>April 18th</p>
                      </div>
                      <div className="grouping not-actioned">
                        <h4>Group 8</h4>
                        <p>April 25th</p>
                      </div>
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
