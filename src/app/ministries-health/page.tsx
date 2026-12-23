import type { Metadata } from "next";
import "@/styles/ministries-health.css";

export const metadata: Metadata = {
  title: "Health Ministry",
  description: "Health Ministry at Church of Christ, Lawanson — promoting physical, mental, and spiritual wellness across the congregation.",
  keywords: "Health Ministry Church of Christ Lawanson, church wellness, health screening Surulere",
  alternates: { canonical: "/ministries-health" },
  openGraph: {
    title: "Health Ministry | Church of Christ, Lawanson",
    description: "Health Ministry at Church of Christ, Lawanson — promoting physical, mental, and spiritual wellness across the congregation.",
    url: "/ministries-health",
  },
  twitter: {
    title: "Health Ministry | Church of Christ, Lawanson",
    description: "Health Ministry at Church of Christ, Lawanson — promoting physical, mental, and spiritual wellness across the congregation.",
  },
};

export default function Page() {
  return (
    <>
{/* Page Hero */}
    <section className="page-hero">
      <img src="/assets/Images/hero-health.jpg" className="page-hero-image" />
      <div className="page-hero-content">
        <h1>Health Ministry</h1>
        <p className="page-tagline">
          Nurturing your body, mind, and spirit through a holistic approach to
          health, rooted in the teachings of the Church of Christ Lawanson.
        </p>
      </div>
    </section>

    {/* Health Ministry Schedule */}
    <section className="section">
      <div className="container">
        <div className="health-schedule">
          <div className="ministry-overview">
            <div className="section-title-span">
              <h2>Health Ministry Schedule</h2>
              <p className="section-subtitle-span">The Health Ministry promotes
                wellness and provides health education to our congregation.
              </p>
            </div>
            <div className="year-schedule">
              <h3>Year 2026</h3>
              <div className="schedule">
                9:00 PM - 9:45 AM
              </div>
            </div>
          </div>

          <div className="summaries-grid">
              {/* Week 1 */}
              <div className="summary-card summary-card-class1">
                <div className="summary-card-content">
                  <h3>Week 1</h3>
                  <span className="summary-age-label class-1">1st March 2026</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Activity:</h4>
                        <p>Health Talk</p>
                      </div>

                      <div className="mini-header">
                        <h4>Topic:</h4>
                        <p>Lifestyle and Preventive Health</p>
                        <h4>Speaker:</h4>
                        <p>Sis. Nsisong Ema</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Week 2 */}
              <div className="summary-card summary-card-class2">
                <div className="summary-card-content">
                  <h3>Week 2</h3>
                  <span className="summary-age-label class-2">8th March 2026</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Activity:</h4>
                        <p>Health Talk</p>
                      </div>

                      <div className="mini-header">
                        <h4>Topic:</h4>
                        <p>Lifestyle and Preventive Health</p>
                        <h4>Speaker:</h4>
                        <p>Sis. Nsisong Ema</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Week 3 */}
              <div className="summary-card summary-card-class3">
                <div className="summary-card-content">
                  <h3>Week 3</h3>
                  <span className="summary-age-label class-3">15th March 2026</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Activity:</h4>
                        <p>Health Talk</p>
                      </div>

                      <div className="mini-header">
                        <h4>Topic:</h4>
                        <p>Lifestyle and Preventive Health</p>
                        <h4>Speaker:</h4>
                        <p>Sis. Nsisong Ema</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Week 4 */}
              <div className="summary-card summary-card-class4">
                <div className="summary-card-content">
                  <h3>Week 4</h3>
                  <span className="summary-age-label class-4">22nd March 2026</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Activity:</h4>
                        <p>Health Talk</p>
                      </div>

                      <div className="mini-header">
                        <h4>Topic:</h4>
                        <p>Lifestyle and Preventive Health</p>
                        <h4>Speaker:</h4>
                        <p>Sis. Nsisong Ema</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Week 5 */}
              <div className="summary-card summary-card-class4">
                <div className="summary-card-content">
                  <h3>Week 5</h3>
                  <span className="summary-age-label class-4">29th March 2026</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Activity:</h4>
                        <p>Health Talk</p>
                      </div>

                      <div className="mini-header">
                        <h4>Topic:</h4>
                        <p>Lifestyle and Preventive Health</p>
                        <h4>Speaker:</h4>
                        <p>Sis. Nsisong Ema</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Youth Meeting */}
              <div className="summary-card summary-card-class-constant">
                <div className="summary-card-content">
                  <h3>Upcoming Health Screening</h3>
                  <span className="summary-age-label class-constant">29th August, 2026</span>
                  <div className="summary-detail-list">
                    <div className="activity-track">
                      <div className="mini-header">
                        <h4>Time:</h4>
                        <p>2:00 PM - 3:00 PM</p>
                      </div>

                      <div className="mini-header">
                        <p>Come check your vitals and receive health consultations all for free.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      
    </section>

    {/* Pillars of Wholeness */}
    <section className="section">
      <div className="container">
        <div className="wholeness-pillars">
          <div className="ministry-overview">
            <div className="section-title-span">
              <h2>Pillars of Wholeness</h2>
              <p className="section-subtitle-span">
                Our ministry focuses on three essential pillars to ensure a balanced
                and godly lifestyle.
              </p>
            </div>
          </div>

          <div className="summaries-grid">
            {/* Mental Wholeness */}
            <div className="summary-card mental-wholeness">
              <img
                    src="/assets/Images/mental-wholeness.png"
                    alt="Counseling Session"
                    className="summary-card-image"
                  />
              <div className="summary-card-content">
                <div>
                  <h3>Mental Wholeness</h3>
                  <p>
                    Find peace that surpasses understanding. We provide spiritual
                    counseling, support groups, and resources for mental clarity
                    and emotional resilience.
                  </p>

                  <ul className="feature-list">
                    <li className="feature-item">
                      <img src="/assets/svgs/icons/check.svg" className="ministry-icons-primary"/>
                      <span className="feature-text-textlight">Christian Counseling</span>
                    </li>
                    <li className="feature-item">
                      <img src="/assets/svgs/icons/check.svg" className="ministry-icons-primary"/>
                      <span className="feature-text-textlight"
                        >Stress Management Workshops</span
                      >
                    </li>
                    <li className="feature-item">
                      <img src="/assets/svgs/icons/check.svg" className="ministry-icons-primary"/>
                      <span className="feature-text-textlight">Support Communities</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Divine Nutrition */}
            <div className="summary-card summary-card--primary">
              <img
                src="/assets/Images/divine-nutrition.png"
                alt="Divine Nutrition"
                className="summary-card-image"
              />
              <div className="summary-card-content">
                <div>
                  <h3 className="summary-card-title--white">Divine Nutrition</h3>
                  <p className="summary-card-description--white">
                    Treating your body as a temple. Learn about biblical diet
                    principles and modern nutrition for sustained energy.
                  </p>
                </div>
              </div>
            </div>

            {/* Sacred Rest */}
            <div className="summary-card">
              <div className="summary-card-content">
                <h3>Sacred Rest</h3>
                <p>
                  Understanding the power of the Sabbath. Techniques for deep
                  sleep and spiritual recharging through silence.
                </p>
              </div>
            </div>

            {/* Professional Guidance CTA */}
            <div className="summary-card summary-card--accent summary-card--wide">
              <div
                className="summary-card-content summary-card-content--flex-between"
              >
                <div>
                  <h3 className="summary-card-subtitle">
                    Need Professional Guidance?
                  </h3>
                  <p className="summary-card-description--dark">
                    Our licensed professionals are available for private
                    consultations on health and wellness.
                  </p>
                </div>
                <a href="#consultation" className="btn btn-primary btn--white"
                  >Request Appointment</a
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Health Ministry Memebers */}
    <section className="section">
      <div className="container">
        <div className="ministry-members">
          <div className="ministry-members-header">
            <h2 className="section-title">Meet Our Members</h2>
            <p className="section-subtitle">
              Compassionate caregivers providing holistic healing through medical expertise and spiritual support.
            </p>
          </div>

          <div className="ministry-members-cards">
              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">HD</div>
                <div className="ministry-member-info">
                  <h3>Dr. Health Director</h3>
                  <p>Health Ministry Director</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">HM</div>
                <div className="ministry-member-info">
                  <h3>Bro. Health Member</h3>
                  <p>Nursing Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">HM</div>
                <div className="ministry-member-info">
                  <h3>Bro. Health Member</h3>
                  <p>Medical Officer</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">HM</div>
                <div className="ministry-member-info">
                  <h3>Bro. Health Member</h3>
                  <p>Counseling Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">HM</div>
                <div className="ministry-member-info">
                  <h3>Bro. Health Member</h3>
                  <p>Health Educator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">HM</div>
                <div className="ministry-member-info">
                  <h3>Bro. Health Member</h3>
                  <p>Wellness Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">HM</div>
                <div className="ministry-member-info">
                  <h3>Bro. Health Member</h3>
                  <p>Team Member</p>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>

    {/* Consultation Form */}
    <section className="section">
      <div className="container">
        <div className="consultation">
          <div className="consultation-form-container">
            <div className="form-header">
              <h2 className="section-title">Request a Confidential Consultation</h2>
              <p className="section-subtitle section-subtitle--no-margin">
                Members are encouraged to discuss all medical issues with the
                church health ministry who are available to provide guidance and support.
                Fill out the form below and a member of our health team will
                contact you within 48 hours. Your privacy is our priority.
              </p>
            </div>

            <form className="consultation-form">
              <div className="form-row">
                <div className="form-group form-group--no-margin">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="form-input"
                  />
                </div>
                <div className="form-group form-group--no-margin">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="0800 000 0000"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group form-group--no-margin">
                <label>Area of Concern</label>
                <select className="form-select">
                  <option>Select an option</option>
                  <option>Mental Wholeness & Counseling</option>
                  <option>Nutrition & Diet Planning</option>
                  <option>General Physical Health</option>
                  <option>Spiritual Wellness Liaison</option>
                </select>
              </div>

              <div className="form-group form-group--no-margin">
                <label>Message (Optional)</label>
                <textarea
                  rows={4}
                  placeholder="Briefly describe how we can assist you..."
                  className="form-textarea"
                ></textarea>
              </div>

              <div className="checkbox-row">
                <input type="checkbox" id="emergency" className="primary-checkbox" />
                <label htmlFor="emergency" className="checkbox-label"
                  >I understand that this consultation is not a replacement for
                  emergency medical care. In case of emergency, please visit the
                  nearest hospital.</label
                >
              </div>

              <button type="submit" className="submit-btn btn btn-accent btn-full">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
