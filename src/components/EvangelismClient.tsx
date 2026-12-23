"use client";

import React, { useState } from "react";
import Link from "next/link";

const MEMBERS = [
  { initials: "OO", name: "Bro. Ogbu Otola", role: "Evangelism Director" },
  { initials: "M1", name: "Bro. Member 1", role: "Outreach Co-ordinator" },
  { initials: "M2", name: "Bro. Member 2", role: "Missions Co-ordinator" },
  { initials: "M3", name: "Bro. Member 3", role: "Discipleship Co-ordinator" },
  { initials: "M4", name: "Bro. Member 4", role: "Community Outreach" },
  { initials: "M5", name: "Bro. Member 5", role: "Team Member" },
  { initials: "M6", name: "Bro. Member 6", role: "Team Member" },
];

export default function EvangelismClient() {
  const [formMessage, setFormMessage] = useState("");

  const handleEvangelismJoin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines: string[] = [];
    for (const [key, value] of data.entries()) {
      if (value && value.toString().trim() !== "") {
        lines.push(`${key}: ${value}`);
      }
    }
    const subject = encodeURIComponent(
      "Evangelism Ministry Application - Church of Christ, Lawanson"
    );
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:josiahchikwendu@gmail.com?subject=${subject}&body=${body}`;
    setFormMessage(
      "Opening your email app to send to josiahchikwendu@gmail.com..."
    );
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <img
          src="/assets/Images/hero-evangelism.jpg"
          alt="Evangelism Ministry"
          className="page-hero-image"
        />
        <div className="page-hero-content">
          <h1>Evangelism Ministry</h1>
          <p className="page-tagline">
            We are a community driven by the Great Commission, dedicated to
            sharing the transformative message of hope, love, and salvation from
            Lawanson to the ends of the earth.
          </p>
        </div>
      </section>

      {/* Vision Without Borders */}
      <section className="section">
        <div className="container">
          <div className="evangelism-activity-schedule">
            <div className="ministry-overview">
              <div className="section-title-span">
                <h2>A Vision Without Borders</h2>
              </div>
              <div className="description-schedule">
                <p className="section-subtitle-span">
                  Our evangelism efforts are focused on three core pillars of
                  impact, ensuring no one is left behind in the dark.
                </p>
              </div>
            </div>

            <div className="summaries-grid">
              {/* Street Ministries */}
              <div className="summary-card monthly-focus">
                <img
                  src="/assets/Images/abl.png"
                  alt="Street Ministry"
                  className="evangelism-card-image"
                />
                <div className="summary-card-content">
                  <h3>Annual Bible Lectures &amp; Indoor Evangelism</h3>
                  <p>
                    Every Saturday, our teams hit the streets of Lawanson and
                    Surulere, bringing physical aid and spiritual nourishment to
                    our direct neighbors.
                  </p>
                </div>
              </div>

              {/* Global Missions */}
              <div className="summary-card summary-card--primary">
                <div className="summary-card-content evangelism-global-content">
                  <div>
                    <h3>Global Impact</h3>
                    <p>
                      Extending our reach beyond Nigeria through social media
                      and supported mission points across the world.
                    </p>
                  </div>
                </div>
              </div>

              {/* Community Support */}
              <div className="summary-card">
                <div className="summary-card-content">
                  <div>
                    <h3>Community Support</h3>
                  </div>
                  <p>
                    Holistic care programs including food drives, medical
                    outreach, and literacy support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section">
        <div className="container">
          <div className="evangelism-stats-grid">
            <div className="evangelism-stat-item">
              <div className="evangelism-stat-number">500+</div>
              <div className="evangelism-stat-label">Lives Impacted Monthly</div>
            </div>
            <div className="evangelism-stat-item">
              <div className="evangelism-stat-number">24/7</div>
              <div className="evangelism-stat-label">Prayer Support</div>
            </div>
            <div className="evangelism-stat-item">
              <div className="evangelism-stat-number">15+</div>
              <div className="evangelism-stat-label">Active Zones</div>
            </div>
            <div className="evangelism-stat-item">
              <div className="evangelism-stat-number">100%</div>
              <div className="evangelism-stat-label">Gospel Centered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section" hidden style={{ display: "none" }}>
        <div className="container">
          <div className="gallery-section">
            <div className="gallery-header">
              <h2 className="section-title">Evangelism Highlights</h2>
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
              >
                See More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Team CTA */}
      <section className="section" id="join">
        <div className="container">
          <div className="evangelism-join-cta">
            <div className="evangelism-join-bg" />

            <div className="evangelism-join-content">
              <div className="evangelism-join-text">
                <h2 className="evangelism-join-title">
                  Ready to shine{" "}
                  <span className="evangelism-join-highlight">The Light?</span>
                </h2>
                <p className="evangelism-join-description">
                  Whether you are a gifted speaker, a quiet servant, there is a
                  place for you on the team.
                </p>
              </div>

              <div className="evangelism-join-form-container">
                <h3 className="evangelism-join-form-title">Join the Team</h3>
                <form
                  className="evangelism-join-form"
                  onSubmit={handleEvangelismJoin}
                >
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    className="evangelism-join-input"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    className="evangelism-join-input"
                  />
                  <button
                    type="submit"
                    className="btn btn-accent evangelism-join-button"
                  >
                    Submit Application
                  </button>
                </form>
                <p className="evangelism-join-note">
                  We&apos;ll respond within 48 hours
                </p>
                {formMessage && (
                  <div
                    className="form-message success"
                    style={{ display: "block", marginTop: "0.75rem" }}
                  >
                    {formMessage}
                  </div>
                )}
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
                Passionate soul-winners carrying the light of Christ to every
                corner of our community.
              </p>
            </div>

            <div className="ministry-members-cards">
              {MEMBERS.map((m) => (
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

      {/* Connect CTA */}
      <section className="section">
        <div className="container">
          <div className="connect">
            <div className="connect-info">
              <h2>Be a Light Bearer</h2>
              <p>
                The harvest is plentiful, but the laborers are few. Join us in
                fulfilling the Great Commission—sharing the gospel from Lawanson
                to the ends of the earth. Support us to spread the Gospel far
                and wide.
              </p>
            </div>
            <div className="connect-btn">
              <Link href="/give#ways-to-support" className="btn btn-primary">
                Support Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
