"use client";

import React, { useState } from "react";
import bulletinData from "@/data/bulletin-data.json";
import { getWatYear } from "@/lib/watTime";
import { sendDirectEmail } from "@/lib/sendEmail";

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
  const [isSending, setIsSending] = useState(false);

  const healthSchedule = ((bulletinData as { healthSchedule?: HealthScheduleItem[] }).healthSchedule || []);
  const currentYear = getWatYear();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const area = (data.get("area") || "").toString().trim();
    const details = (data.get("details") || "").toString().trim();
    const emergencyAck = data.get("emergency") === "on";

    if (!name || !phone || !area || !emergencyAck) {
      setFormError(true);
      setFormMessage(
        "Please complete all required fields (Full Name, Phone Number, Area of Concern, and the acknowledgement checkbox) before submitting."
      );
      return;
    }

    setIsSending(true);
    setFormError(false);
    setFormMessage("Sending your consultation request...");
    const fields: Record<string, string> = {
      "Full Name": name,
      "Phone Number": phone,
      "Area of Concern": area,
      "Emergency Care Disclaimer Acknowledged": "Yes",
    };
    if (details) {
      fields["Message (Optional)"] = details;
    }

    const result = await sendDirectEmail({
      subject: `Health Ministry Consultation Request - ${name}`,
      fields,
    });
    setIsSending(false);
    if (result.ok) {
      setFormError(false);
      setFormMessage("Your consultation request has been sent successfully.");
      form.reset();
    } else {
      setFormError(true);
      setFormMessage(
        result.error || "Unable to send consultation request. Please try again."
      );
    }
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
                    <h3>Mental Wellness &amp; Stress Relief</h3>
                    <p>
                      Find lasting calm and balance. We provide counseling,
                      support groups, and practical health resources to help you
                      manage stress, build emotional resilience, and restore
                      mental clarity.
                    </p>

                    <ul className="feature-list">
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt=""
                          className="ministry-icons-primary"
                        />
                        <span className="feature-text-textlight">
                          Individual Counseling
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
                          Mental Health Support Communities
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
                    <h3 className="summary-card-title--white">Divine Nutrition</h3>
                    <p className="summary-card-description--white">
                      Treating your body as a temple. Learn about biblical diet
                      principles and modern nutrition for sustained energy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Professional Guidance CTA */}
              <div
                className="summary-card summary-card--accent summary-card--wide"
                style={{ gridColumn: "1 / -1" }}
              >
                <div
                  className="summary-card-content summary-card-content--flex-between"
                  style={{
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    gap: "1.25rem",
                  }}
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
                  <a href="#consultation" className="btn btn-primary btn--white">
                    Request Appointment
                    <img
                      src="/assets/svgs/icons/chevron-right.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="cta-icon"
                    />
                  </a>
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
          <div className="consultation">
            <div className="consultation-form-container">
              <div className="form-header">
                <h2 className="section-title">
                  Request a Confidential Consultation
                </h2>
                <p className="section-subtitle section-subtitle--no-margin">
                  Members are encouraged to discuss all medical issues with the
                  church health ministry who are available to provide guidance
                  and support. Fill out the form below and a member of our
                  health team will contact you within 48 hours. Your privacy is
                  our priority.
                </p>
              </div>

              <form className="consultation-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group form-group--no-margin">
                    <label htmlFor="health-name">Full Name</label>
                    <input
                      id="health-name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group form-group--no-margin">
                    <label htmlFor="health-phone">Phone Number</label>
                    <input
                      id="health-phone"
                      name="phone"
                      type="tel"
                      placeholder="0800 000 0000"
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="form-group form-group--no-margin">
                  <label htmlFor="health-area">Area of Concern</label>
                  <select
                    id="health-area"
                    name="area"
                    className="form-select"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option value="Nutrition & Diet Planning">
                      Nutrition &amp; Diet Planning
                    </option>
                    <option value="General Physical Health">
                      General Physical Health
                    </option>
                  </select>
                </div>

                <div className="form-group form-group--no-margin">
                  <label htmlFor="health-details">Message (Optional)</label>
                  <textarea
                    id="health-details"
                    name="details"
                    rows={4}
                    placeholder="Briefly describe how we can assist you..."
                    className="form-textarea"
                  ></textarea>
                </div>

                <div className="checkbox-row">
                  <input
                    type="checkbox"
                    id="emergency"
                    name="emergency"
                    className="primary-checkbox"
                    required
                  />
                  <label htmlFor="emergency" className="checkbox-label">
                    I understand that this consultation is not a replacement for
                    emergency medical care. In case of emergency, please visit
                    the nearest hospital.
                  </label>
                </div>

                <button
                  type="submit"
                  className="submit-btn btn btn-accent btn-full"
                >
                  Submit Request
                  <img
                    src="/assets/svgs/icons/chevron-right.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="cta-icon"
                  />
                </button>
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
        </div>
      </section>
    </>
  );
}
