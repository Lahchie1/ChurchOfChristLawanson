"use client";

import React, { useState } from "react";
import bulletinData from "@/data/bulletin-data.json";

interface HealthScheduleItem {
  label?: string;
  date?: string;
  activity?: string;
  topic?: string;
  speaker?: string;
  time?: string;
  description?: string;
}

const HEALTH_MEMBERS = [
  { initials: "SN", name: "Sis. Nsisong", role: "Co-ordinator" },
  { initials: "IM", name: "Sis. Iquo Michael", role: "Nurse" },
  { initials: "AE", name: "Sis. Anne Ekpo", role: "Nurse" },
  { initials: "HE", name: "Sis. Hope Essien", role: "Member" },
];

export default function HealthClient() {
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState(false);

  const healthSchedule = ((bulletinData as { healthSchedule?: HealthScheduleItem[] }).healthSchedule || []);
  const currentYear = new Date().getFullYear();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const area = (data.get("area") || "").toString().trim();
    const details = (data.get("details") || "").toString().trim();
    const emergencyAck = data.get("emergency") === "on";

    if (!name || !phone || !email || !area || !emergencyAck) {
      setFormError(true);
      setFormMessage(
        "Please complete all required fields (Name, Phone, Email, Area of Focus, and the acknowledgement checkbox) before submitting."
      );
      return;
    }

    setFormError(false);
    const subject = encodeURIComponent(
      `Health Ministry Consultation Request - ${name}`
    );
    const bodyLines = [
      "Health Ministry Consultation Request",
      "",
      `Full Name: ${name}`,
      `Phone Number: ${phone}`,
      `Email Address: ${email}`,
      `Area of Focus: ${area}`,
      `Medical Emergency Disclaimer Acknowledged: Yes`,
    ];
    if (details) {
      bodyLines.push(`Details / Specific Concerns: ${details}`);
    }
    const body = encodeURIComponent(bodyLines.join("\n"));

    window.location.href = `mailto:josiahchikwendu@gmail.com?subject=${subject}&body=${body}`;
    setFormMessage(
      "Opening your email app to send your consultation request to josiahchikwendu@gmail.com..."
    );
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <img
          src="/assets/Images/hero-health.jpg"
          alt="Health Ministry"
          className="page-hero-image"
        />
        <div className="page-hero-content">
          <h1>Health Ministry</h1>
          <p className="page-tagline">
            Nurturing your body, mind, and spirit through a holistic approach to
            health, rooted in the teachings of the Church of Christ Lawanson.
          </p>
        </div>
      </section>

      {/* Health Ministry Schedule — hidden when bulletin has no health schedule */}
      {healthSchedule.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="health-schedule">
              <div className="ministry-overview">
                <div className="section-title-span">
                  <h2>Health Ministry Schedule</h2>
                  <p className="section-subtitle-span">
                    The Health Ministry promotes wellness and provides health
                    education to our congregation.
                  </p>
                </div>
                <div className="year-schedule">
                  <h3>Year {currentYear}</h3>
                  <div className="schedule">9:00 PM - 9:45 AM</div>
                </div>
              </div>

              <div className="summaries-grid">
                {healthSchedule.map((item, idx) => (
                  <div
                    className={`summary-card summary-card-class${(idx % 4) + 1}`}
                    key={`${item.label || "item"}-${idx}`}
                  >
                    <div className="summary-card-content">
                      <h3>{item.label || `Schedule ${idx + 1}`}</h3>
                      {item.date && (
                        <span className={`summary-age-label class-${(idx % 4) + 1}`}>
                          {item.date}
                        </span>
                      )}
                      <div className="summary-detail-list">
                        <div className="activity-track">
                          {item.activity && (
                            <div className="mini-header">
                              <h4>Activity:</h4>
                              <p>{item.activity}</p>
                            </div>
                          )}
                          {(item.topic || item.speaker) && (
                            <div className="mini-header">
                              {item.topic && (
                                <>
                                  <h4>Topic:</h4>
                                  <p>{item.topic}</p>
                                </>
                              )}
                              {item.speaker && (
                                <>
                                  <h4>Speaker:</h4>
                                  <p>{item.speaker}</p>
                                </>
                              )}
                            </div>
                          )}
                          {item.time && (
                            <div className="mini-header">
                              <h4>Time:</h4>
                              <p>{item.time}</p>
                            </div>
                          )}
                          {item.description && (
                            <div className="mini-header">
                              <p>{item.description}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Pillars of Wholeness */}
      <section className="section">
        <div className="container">
          <div className="wholeness-pillars">
            <div className="ministry-overview">
              <div className="section-title-span">
                <h2>Pillars of Wholeness</h2>
                <p className="section-subtitle-span">
                  Our ministry focuses on three essential pillars to ensure a
                  balanced and godly lifestyle.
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
                      Find peace that surpasses understanding. We provide
                      spiritual counseling, support groups, and resources for
                      mental clarity and emotional resilience.
                    </p>

                    <ul className="feature-list">
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt=""
                          className="ministry-icons-primary"
                        />
                        <span className="feature-text-textlight">
                          Christian Counseling
                        </span>
                      </li>
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt=""
                          className="ministry-icons-primary"
                        />
                        <span className="feature-text-textlight">
                          Stress Management Workshops
                        </span>
                      </li>
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt=""
                          className="ministry-icons-primary"
                        />
                        <span className="feature-text-textlight">
                          Support Communities
                        </span>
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
                    <h3>Divine Nutrition</h3>
                    <p>
                      Learn to honor God with how you fuel your body. Workshops on
                      whole foods, biblical fasting, and practical healthy meal
                      preparation.
                    </p>

                    <ul className="feature-list">
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt=""
                          className="ministry-icons-white"
                        />
                        <span className="feature-text-white">
                          Healthy Cooking Classes
                        </span>
                      </li>
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt=""
                          className="ministry-icons-white"
                        />
                        <span className="feature-text-white">
                          Nutritional Guidance
                        </span>
                      </li>
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt=""
                          className="ministry-icons-white"
                        />
                        <span className="feature-text-white">
                          Daniel Fast Resources
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Physical Vitality */}
              <div className="summary-card physical-vitality">
                <img
                  src="/assets/Images/physical-vitality.png"
                  alt="Physical Vitality"
                  className="summary-card-image"
                />
                <div className="summary-card-content">
                  <div>
                    <h3>Physical Vitality</h3>
                    <p>
                      Strengthen your temple through joyful movement. Group
                      walks, stretching sessions, and community health walks
                      designed for all ages.
                    </p>

                    <ul className="feature-list">
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt=""
                          className="ministry-icons-primary"
                        />
                        <span className="feature-text-textlight">
                          Active Living Groups
                        </span>
                      </li>
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt=""
                          className="ministry-icons-primary"
                        />
                        <span className="feature-text-textlight">
                          Monthly Health Walks
                        </span>
                      </li>
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt=""
                          className="ministry-icons-primary"
                        />
                        <span className="feature-text-textlight">
                          Preventative Health Screenings
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Members */}
      <section className="section">
        <div className="container">
          <div className="ministry-members">
            <div className="ministry-members-header">
              <h2 className="section-title">Meet Our Members</h2>
              <p className="section-subtitle">
                Caring professionals and volunteers dedicated to nurturing the
                physical and mental wellness of our church family.
              </p>
            </div>

            <div className="ministry-members-cards">
              {HEALTH_MEMBERS.map((m) => (
                <div className="ministry-member-item" key={m.name}>
                  <div className="ministry-member-avatar" aria-hidden="true">
                    {m.initials}
                  </div>
                  <div className="ministry-member-info">
                    <h3>{m.name}</h3>
                    <p>{m.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="section" id="consultation">
        <div className="container">
          <div className="consultation-form">
            <div className="section-header">
              <h2>Request a Wellness Consultation</h2>
              <p className="section-subtitle">
                Schedule a confidential conversation with a Health Ministry
                team member.
              </p>
            </div>

            <form className="consultation-form-grid" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="health-name">
                  Full Name *
                </label>
                <input
                  id="health-name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="health-phone">
                  Phone Number *
                </label>
                <input
                  id="health-phone"
                  name="phone"
                  type="tel"
                  className="form-input"
                  placeholder="+234..."
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="health-email">
                  Email Address *
                </label>
                <input
                  id="health-email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="health-area">
                  Area of Focus *
                </label>
                <select
                  id="health-area"
                  name="area"
                  className="form-select"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select an area...
                  </option>
                  <option value="Nutrition & Diet Planning">
                    Nutrition &amp; Diet Planning
                  </option>
                  <option value="General Physical Health">
                    General Physical Health
                  </option>
                </select>
              </div>
              <div className="form-group form-group-full">
                <label className="form-label" htmlFor="health-details">
                  Details / Specific Concerns (Optional)
                </label>
                <textarea
                  id="health-details"
                  name="details"
                  className="form-textarea"
                  placeholder="Share how we can best support you..."
                ></textarea>
              </div>
              <div className="form-group form-group-full">
                <div className="checkbox-container">
                  <input
                    type="checkbox"
                    id="emergency"
                    name="emergency"
                    className="checkbox"
                    required
                  />
                  <label htmlFor="emergency">
                    I understand this is not for medical emergencies. (If
                    experiencing a crisis, please call emergency services.) *
                  </label>
                </div>
              </div>
              <div className="form-group form-group-full">
                <button type="submit" className="btn btn-primary btn-full">
                  Submit Request
                  <img
                    src="/assets/svgs/icons/chevron-right.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="cta-icon"
                  />
                </button>
              </div>
            </form>
            {formMessage && (
              <div
                className={`form-message ${formError ? "error" : "success"}`}
                style={{ display: "block", marginTop: "1rem" }}
              >
                {formMessage}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
