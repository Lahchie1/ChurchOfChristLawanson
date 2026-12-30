"use client";

import React, { useEffect, useRef, useState } from "react";
import bulletinData from "@/data/bulletin-data.json";

export default function WorshipClient() {
  const [fabOpen, setFabOpen] = useState(false);
  const fabRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (fabRef.current && !fabRef.current.contains(event.target as Node)) {
        setFabOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <img
          src="/assets/Images/hero-worship.png"
          alt="Lord's Supper communion table in warm sanctuary light"
          className="page-hero-image"
        />
        <div className="page-hero-content">
          <h1>Worship &amp; Services</h1>
          <p className="page-tagline">
            Join us in fellowship as we praise God and study His word together.
            Experience spiritual growth and community.
          </p>
        </div>
      </section>

      <main>
        {/* Worship Rhythm Overview */}
        <section className="section worship-overview-section">
          <div className="container">
            <div className="worship-rhythm-grid">
              <article className="rhythm-card rhythm-card--featured">
                <span className="rhythm-badge">Weekly rhythm</span>
                <h3>Worship that centers Christ</h3>
                <p>
                  Every gathering is designed to help believers pray sincerely,
                  study Scripture faithfully, and grow together in love and
                  truth.
                </p>
              </article>

              <article className="rhythm-card">
                <span className="rhythm-badge">Sunday</span>
                <h3>Sunday School &amp; Worship</h3>
                <p>
                  Begin with Bible-centered teaching and continue with a rich,
                  reverent worship experience for the whole family.
                </p>
              </article>

              <article className="rhythm-card">
                <span className="rhythm-badge">Midweek</span>
                <h3>Prayer &amp; Bible Study</h3>
                <p>
                  Strengthen your faith midweek through focused teaching, music,
                  and prayer meetings built for spiritual growth.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Weekly Schedules */}
        <section className="section">
          <div className="container">
            <div className="worship-schedule-shell">
              <div className="worship-shell-header">
                <h2 className="section-title">Our Weekly Schedules</h2>
                <p className="section-subtitle">
                  Regular opportunities for worship, Bible study, and collective
                  prayer throughout the week.
                </p>
              </div>

              {/* Sunday Service */}
              <div className="schedule-block" id="sunday-services">
                <div className="schedule-block-heading">
                  <h3>Sunday Service</h3>
                </div>

                <div className="sunday-grid">
                  <article className="sunday-card">
                    <div className="sunday-card-top">
                      <span className="time-pill">8:45 AM - 10:00 AM</span>
                      <img
                        src="/assets/svgs/icons/holy-bible.svg"
                        alt=""
                        className="schedule-icon"
                      />
                    </div>
                    <h4>Sunday School</h4>
                    <p>
                      Learn from indepth exploration of bible teachings, music
                      classes, health talks and other teachings that need to be
                      exposed.
                    </p>
                  </article>

                  <article className="sunday-card sunday-card--highlight">
                    <div className="sunday-card-top">
                      <span className="time-pill">10:15 AM - 12:00 PM</span>
                      <img
                        src="/assets/svgs/icons/holy-bible.svg"
                        alt=""
                        className="schedule-icon"
                      />
                    </div>
                    <h4>Morning Worship</h4>
                    <p>
                      Worship activities featuring the five (5) acts which are
                      congregational singing, prayer, Lord&apos;s supper, giving
                      and sermon.
                    </p>
                  </article>

                  <article className="sunday-card">
                    <div className="sunday-card-top">
                      <span className="time-pill">6:00 PM - 7:00 PM</span>
                      <img
                        src="/assets/svgs/icons/holy-bible.svg"
                        alt=""
                        className="schedule-icon"
                      />
                    </div>
                    <h4>Evening Worship</h4>
                    <p>
                      Another Session of worship activities for brethren who
                      were unable to attend morning worship and desire to
                      worship.
                    </p>
                  </article>
                </div>
              </div>

              {/* Mid-Week Activities */}
              <div className="schedule-block" id="midweekServices">
                <div className="schedule-block-heading">
                  <h3>Mid-Week Activities</h3>
                </div>

                <div className="midweek-grid">
                  <article className="midweek-card">
                    <div className="midweek-card-day">
                      <span className="day-name">Tuesday</span>
                      <span className="day-time-text">
                        {bulletinData.weeklyClasses?.sistersClass?.time || "7:00 PM - 8:00 PM"}
                      </span>
                    </div>
                    <div className="midweek-card-body">
                      <h4>Sister&apos;s Class</h4>
                      <p>
                        {bulletinData.weeklyClasses?.sistersClass?.programme
                          ? `This Week (${bulletinData.weeklyClasses.sistersClass.date}): ${bulletinData.weeklyClasses.sistersClass.programme}`
                          : `This Week (${bulletinData.weeklyClasses?.sistersClass?.date || "Tuesday"}): Moderator — ${bulletinData.weeklyClasses?.sistersClass?.moderator || "TBA"}, Leader — ${bulletinData.weeklyClasses?.sistersClass?.leader || "TBA"}.`}
                      </p>
                    </div>
                  </article>

                  <article className="midweek-card">
                    <div className="midweek-card-day">
                      <span className="day-name">Wednesday</span>
                      <span className="day-time-text">
                        {bulletinData.weeklyClasses?.wednesdayClass?.time || "6:30 PM - 8:00 PM"}
                      </span>
                    </div>
                    <div className="midweek-card-body">
                      <h4>Bible Study &amp; Music Class</h4>
                      <p>
                        {bulletinData.weeklyClasses?.wednesdayClass?.programme
                          ? `This Week (${bulletinData.weeklyClasses.wednesdayClass.date}): ${bulletinData.weeklyClasses.wednesdayClass.programme}`
                          : `This Week (${bulletinData.weeklyClasses?.wednesdayClass?.date || "Wednesday"}): ${bulletinData.weeklyClasses?.wednesdayClass?.topic || "Bible Study & Singing"} — Leader: ${bulletinData.weeklyClasses?.wednesdayClass?.leader || "TBA"}, Song Leader: ${bulletinData.weeklyClasses?.wednesdayClass?.songLeader || "TBA"}.`}
                      </p>
                    </div>
                  </article>

                  <article className="midweek-card">
                    <div className="midweek-card-day">
                      <span className="day-name">Thursday</span>
                      <span className="day-time-text">7:00 PM - 8:00 PM</span>
                    </div>
                    <div className="midweek-card-body">
                      <h4>Prayer Meeting</h4>
                      <p>
                        Fellowship as a zone, share and solve problems, pray with
                        love and unity.
                      </p>
                    </div>
                  </article>

                  <article className="midweek-card">
                    <div className="midweek-card-day">
                      <span className="day-name">Friday</span>
                      <span className="day-time-text">
                        {bulletinData.weeklyClasses?.youthClass?.time || "7:00 PM - 8:30 PM"}
                      </span>
                    </div>
                    <div className="midweek-card-body">
                      <h4>Youth Class</h4>
                      <p>
                        {`This Week (${bulletinData.weeklyClasses?.youthClass?.date || "Friday"}): ${bulletinData.weeklyClasses?.youthClass?.programme || "Fellowship and be equipped with God's Word as youths"}`}
                      </p>
                    </div>
                  </article>
                </div>
              </div>

              {/* Monthly Activities */}
              <div className="schedule-block" id="monthly-activities">
                <div className="schedule-block-heading">
                  <h3>Monthly Activities</h3>
                </div>

                <div className="monthly-grid">
                  <article className="monthly-card">
                    <div className="monthly-icon-wrap">
                      <img src="/assets/svgs/icons/users.svg" alt="" />
                    </div>
                    <div>
                      <h4>1st Sunday</h4>
                      <p>Church meeting</p>
                    </div>
                  </article>

                  <article className="monthly-card">
                    <div className="monthly-icon-wrap">
                      <img src="/assets/svgs/icons/prayer.svg" alt="" />
                    </div>
                    <div>
                      <h4>2nd Saturday</h4>
                      <p>Fasting and Prayer</p>
                    </div>
                  </article>

                  <article className="monthly-card">
                    <div className="monthly-icon-wrap">
                      <img src="/assets/svgs/icons/users.svg" alt="" />
                    </div>
                    <div>
                      <h4>Last Sunday</h4>
                      <p>Youth Meeting</p>
                    </div>
                  </article>

                  <article className="monthly-card">
                    <div className="monthly-icon-wrap">
                      <img src="/assets/svgs/icons/prayer.svg" alt="" />
                    </div>
                    <div>
                      <h4>Last Thursday</h4>
                      <p>General Prayer Meeting</p>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* First time visiting CTA */}
        <section className="section worship-visit-section" id="visit-us">
          <div className="container">
            <div className="visit-card">
              <div className="visit-copy">
                <h2>First time visiting?</h2>
                <p>
                  We are a welcoming community of believers following the new
                  testament pattern of worship. We would love to have your
                  presence in our midst.
                </p>
              </div>

              <div className="visit-actions">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Church+of+Christ+Lawanson+9%2F11+Odubiyi+Street+Ikate+Surulere+Lagos+Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light"
                  onClick={(e) => e.stopPropagation()}
                >
                  Get Directions
                  <img
                    src="/assets/svgs/icons/chevron-right.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="cta-icon"
                  />
                </a>

                <div
                  className={`contact-fab preacher-contact-fab${fabOpen ? " is-open" : ""}`}
                  id="preacherContactFab"
                  ref={fabRef}
                >
                  <button
                    type="button"
                    className={`btn btn-primary preacher-contact-toggle${fabOpen ? " selected" : ""}`}
                    aria-label="Open preacher contact options"
                    aria-expanded={fabOpen}
                    onClick={(e) => {
                      e.preventDefault();
                      setFabOpen((prev) => !prev);
                    }}
                  >
                    <img
                      src="/assets/svgs/icons/phone.svg"
                      className="contact-icon"
                      alt=""
                    />
                    <span>Contact Preacher</span>
                  </button>

                  <div className="contact-fab-options">
                    <a
                      href="tel:+2348069553181"
                      className="contact-fab-option call-option"
                      aria-label="Call preacher"
                      title="Call"
                    >
                      <img
                        src="/assets/svgs/icons/phone.svg"
                        className="call-icon"
                        alt="Call"
                      />
                    </a>

                    <a
                      href="https://wa.me/2348069553181?text=Hello%20Bro.%20Ogbu%20Otola%2C%20my%20name%20is%20%5BYour%20Name%5D.%20I%20plan%20to%20visit%20the%20congregation%20and%20so%20I%20am%20reaching%20out%20to%20get%20more%20clarity%20on%20reaching%20the%20church%20premises."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-fab-option whatsapp-option"
                      aria-label="WhatsApp preacher"
                      title="WhatsApp"
                    >
                      <img
                        src="/assets/svgs/icons/whatsapp.svg"
                        className="icon"
                        alt="WhatsApp"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
