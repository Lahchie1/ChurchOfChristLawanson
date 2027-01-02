"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import bulletinData from "@/data/bulletin-data.json";
import { getWatYear } from "@/lib/watTime";
import { sendDirectEmail } from "@/lib/sendEmail";

const TOTAL_SLIDES = 4;

export default function HomeClient() {
  const router = useRouter();
  const watYear = getWatYear();
  const [currentSlide, setCurrentSlide] = useState(1);
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev >= TOTAL_SLIDES ? 1 : prev + 1));
    }, 10000);
  };

  useEffect(() => {
    startInterval();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const changeSlide = (delta: number) => {
    setCurrentSlide((prev) => {
      const next = prev + delta;
      if (next > TOTAL_SLIDES) return 1;
      if (next < 1) return TOTAL_SLIDES;
      return next;
    });
    startInterval();
  };

  const goToSlide = (n: number) => {
    setCurrentSlide(n);
    startInterval();
  };

  const handleEnquiry = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const fields: Record<string, string> = {};
    for (const [key, value] of data.entries()) {
      if (value && value.toString().trim() !== "") {
        fields[key] = value.toString().trim();
      }
    }
    setIsSending(true);
    setFormError(false);
    setFormMessage("Sending your message...");
    const result = await sendDirectEmail({
      subject: "Website Enquiry - Church of Christ, Lawanson",
      fields,
    });
    setIsSending(false);
    if (result.ok) {
      setFormError(false);
      setFormMessage("Your message has been sent successfully.");
      form.reset();
    } else {
      setFormError(true);
      setFormMessage(result.error || "Unable to send message. Please try again.");
    }
  };

  return (
    <>
      {/* Hero Slider */}
      <section className="hero-slider">
        <div className="slider-container">
          {/* Slide 1 */}
          <div
            className={`slide${currentSlide === 1 ? " active" : ""}`}
            data-slide="1"
            onClick={() => router.push("/worship")}
          >
            <div
              className="slide-bg"
              style={{
                backgroundImage: 'url("/assets/Images/slide1.png")',
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>

          {/* Slide 2 */}
          <div
            className={`slide${currentSlide === 2 ? " active" : ""}`}
            data-slide="2"
            onClick={() => router.push("/resources")}
          >
            <div
              className="slide-bg"
              style={{
                backgroundImage: 'url("/assets/Images/slide2.png")',
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>

          {/* Slide 3 */}
          <div
            className={`slide${currentSlide === 3 ? " active" : ""}`}
            data-slide="3"
            onClick={() => router.push("/give")}
          >
            <div
              className="slide-bg"
              style={{
                backgroundImage: 'url("/assets/Images/slide3.png")',
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>

          {/* Slide 4 */}
          <div
            className={`slide${currentSlide === 4 ? " active" : ""}`}
            data-slide="4"
            onClick={() => router.push("/worship")}
          >
            <div
              className="slide-bg"
              style={{
                backgroundImage: 'url("/assets/Images/slide4.png")',
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>
        </div>

        {/* Slider Controls */}
        <div className="slider-controls">
          <button
            type="button"
            className="slider-arrow slider-prev"
            onClick={() => changeSlide(-1)}
            aria-label="Previous slide"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </button>
          <div className="slider-dots">
            <button
              type="button"
              className={`dot${currentSlide === 1 ? " active" : ""}`}
              onClick={() => goToSlide(1)}
              aria-label="Slide 1"
            />
            <button
              type="button"
              className={`dot${currentSlide === 2 ? " active" : ""}`}
              onClick={() => goToSlide(2)}
              aria-label="Slide 2"
            />
            <button
              type="button"
              className={`dot${currentSlide === 3 ? " active" : ""}`}
              onClick={() => goToSlide(3)}
              aria-label="Slide 3"
            />
            <button
              type="button"
              className={`dot${currentSlide === 4 ? " active" : ""}`}
              onClick={() => goToSlide(4)}
              aria-label="Slide 4"
            />
          </div>
          <button
            type="button"
            className="slider-arrow slider-next"
            onClick={() => changeSlide(1)}
            aria-label="Next slide"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>

      {/* Quick Info 1 Section */}
      <section className="quick-info-1">
        <div className="container">
          <div className="info-grid">
            <div className="quick-info-card">
              <p>Weekly Attendance</p>
              <div className="major-info">
                <span className="major-info-number">300+</span>
              </div>
            </div>
            <div className="quick-info-card-2">
              <p>Total Members</p>
              <div className="major-info">
                <span className="major-info-number">400+</span>
              </div>
            </div>
            <div className="quick-info-card">
              <p>Years of Service</p>
              <div className="major-info-number">
                <span className="major-info">60+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thought for the Week - Overlapping */}
      <section className="thought-section">
        <div className="container">
          <div className="thought-box">
            <h3>Thought for the Week</h3>
            <blockquote>
              &ldquo;{bulletinData.thoughtForTheWeek.quote}&rdquo;
            </blockquote>
            {bulletinData.thoughtForTheWeek.cite &&
              bulletinData.thoughtForTheWeek.cite.trim() !== "" && (
                <cite>&mdash; {bulletinData.thoughtForTheWeek.cite}</cite>
              )}
          </div>
        </div>
      </section>

      {/* Quick Info 2 Section */}
      <section
        className="quick-info-2"
        style={{
          backgroundImage: 'url("/assets/Images/attendance-section.png")',
          backgroundSize: "cover",
        }}
      >
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <div className="info-icon">
                <img
                  src="/assets/svgs/icons/church.svg"
                  alt="location"
                  className="info-icons"
                />
              </div>
              <h3>Sunday Worship</h3>
              <p>8:45 AM - 12:00 PM</p>
              <Link href="/worship" className="link-arrow">
                View Schedule →
              </Link>
            </div>
            <div className="info-card">
              <div className="info-icon">
                <img
                  src="/assets/svgs/icons/holy-bible.svg"
                  alt="location"
                  className="info-icons"
                />
              </div>
              <h3>Midweek Activities</h3>
              <p>Tues, Wed, Fri, Thurs &amp; Sat</p>
              <Link href="/worship#midweekServices" className="link-arrow">
                Learn More →
              </Link>
            </div>
            <div className="info-card">
              <div className="info-icon">
                <img
                  src="/assets/svgs/icons/handshake.svg"
                  alt="location"
                  className="info-icons"
                />
              </div>
              <h3>Get Involved</h3>
              <p>Join a ministry today</p>
              <Link href="/ministries-all" className="link-arrow">
                Our Ministries →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Page Summaries Section */}
      <section className="section">
        <div className="container">
          <div className="summaries">
            <div className="summaries-header">
              <h2>Explore Our Church</h2>
              <p className="section-subtitle">
                Discover the many ways you can get involved, grow in your faith,
                and connect with others at Church of Christ, Lawanson.
              </p>
            </div>
            <div className="summaries-grid">
              <div className="summary-card">
                <div>
                  <img
                    src="/assets/Images/about-us.png"
                    alt="About Us"
                    className="summary-card-image"
                  />
                </div>
                <div className="summary-card-content">
                  <h3>About Us</h3>
                  <p>
                    Learn about our history, beliefs, and mission. Meet our
                    minister Bro. Ogbu Otola and discover our dedicated church
                    leaders who serve our congregation.
                  </p>
                  <Link href="/about-who-we-are" className="summary-link">
                    Learn More →
                  </Link>
                </div>
              </div>
              <div className="summary-card">
                <div>
                  <img
                    src="/assets/Images/worship.png"
                    alt="Worship & Services"
                    className="summary-card-image"
                  />
                </div>
                <div className="summary-card-content">
                  <h3>Worship &amp; Services</h3>
                  <p>
                    Join us every Sunday for worship at 8:45 AM. We also have
                    mid-week Bible classes, prayer meetings, and special services
                    throughout the week.
                  </p>
                  <Link href="/worship" className="summary-link">
                    View Schedule →
                  </Link>
                </div>
              </div>
              <div className="summary-card">
                <div>
                  <img
                    src="/assets/Images/ministries.png"
                    alt="Ministries"
                    className="summary-card-image"
                  />
                </div>
                <div className="summary-card-content">
                  <h3>Ministries</h3>
                  <p>
                    Get involved in our various ministries including
                    Children&apos;s Ministry, Youth Ministry, Sisters&apos;
                    Fellowship, Evangelism, and Health Ministry.
                  </p>
                  <Link href="/ministries-all" className="summary-link">
                    Get Involved →
                  </Link>
                </div>
              </div>
              <div className="summary-card">
                <div>
                  <img
                    src="/assets/Images/announcement.png"
                    alt="Announcements"
                    className="summary-card-image"
                  />
                </div>
                <div className="summary-card-content">
                  <h3>Announcements</h3>
                  <p>
                    Stay updated with the latest church news, upcoming events,
                    quarterly support programs, retreats, and important notices
                    for the congregation.
                  </p>
                  <Link href="/announcements" className="summary-link">
                    Read More →
                  </Link>
                </div>
              </div>
              <div className="summary-card">
                <div>
                  <img
                    src="/assets/Images/resources.png"
                    alt="Resources"
                    className="summary-card-image"
                  />
                </div>
                <div className="summary-card-content">
                  <h3>Resources</h3>
                  <p>
                    Listen to inspiring messages from our minister. All sermons
                    align with our {watYear} theme: The Transformed Life. Watch live or
                    catch up on past teachings.
                  </p>
                  <Link href="/resources" className="summary-link">
                    Access Resources →
                  </Link>
                </div>
              </div>
              <div className="summary-card">
                <div>
                  <img
                    src="/assets/Images/giving.png"
                    alt="Give"
                    className="summary-card-image"
                  />
                </div>
                <div className="summary-card-content">
                  <h3>Give</h3>
                  <p>
                    Support the Lord&apos;s work, the several projects the
                    church has and also contribute towards helping the sick and
                    needy ones through our UBA accounts.
                  </p>
                  <Link href="/give" className="summary-link">
                    Give Now →
                  </Link>
                </div>
              </div>
              <div className="summary-card">
                <div>
                  <img
                    src="/assets/Images/contact.png"
                    alt="Contact"
                    className="summary-card-image"
                  />
                </div>
                <div className="summary-card-content">
                  <h3>Contact</h3>
                  <p>
                    Contact us for prayers, counseling, or any inquiries.
                    We&apos;d love to hear from you.
                  </p>
                  <Link href="/contact" className="summary-link">
                    Contact Us →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Section */}
      <section className="enquiry-section" id="enquiry">
        <div className="enquiry-container">
          <div className="enquiry-wrapper">
            <div className="enquiry-info">
              <h2>Get In Touch</h2>
              <p className="enquiry-subtitle">
                We&apos;d love to hear from you. Send us a message and we&apos;ll
                respond as soon as possible.
              </p>

              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">
                    <img
                      src="/assets/svgs/icons/location-pin.svg"
                      alt="location"
                      className="icons"
                    />
                  </span>
                  <div>
                    <h4>Visit Us</h4>
                    <p>
                      9/11 Odubiyi Street, Ikate
                      <br />
                      Surulere, Lagos, Nigeria
                    </p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">
                    <img
                      src="/assets/svgs/icons/phone.svg"
                      alt="call"
                      className="icons"
                    />
                  </span>
                  <div>
                    <h4>Call Us</h4>
                    <p>
                      08069553181
                      <br />
                      07014950046
                      <br />
                      07049172845
                    </p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">
                    <img
                      src="/assets/svgs/icons/envelope.svg"
                      alt="mail"
                      className="icons"
                    />
                  </span>
                  <div>
                    <h4>Email Us</h4>
                    <p>coclawanson@yahoo.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="enquiry-form-wrapper">
              <form
                className="enquiry-form"
                id="enquiryForm"
                onSubmit={handleEnquiry}
              >
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="enqName">Your Name *</label>
                    <input
                      type="text"
                      id="enqName"
                      name="name"
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="enqEmail">Email Address *</label>
                    <input
                      type="email"
                      id="enqEmail"
                      name="email"
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="enqPhone">Phone Number</label>
                    <input
                      type="tel"
                      id="enqPhone"
                      name="phone"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="enqSubject">Subject *</label>
                    <select id="enqSubject" name="subject" required>
                      <option value="">Select a subject</option>
                      <option value="prayer">Prayer Request</option>
                      <option value="counseling">Counseling</option>
                      <option value="membership">Membership Inquiry</option>
                      <option value="baptism">Baptism Inquiry</option>
                      <option value="visitation">Home Visitation</option>
                      <option value="general">General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="enqMessage">Your Message *</label>
                  <textarea
                    id="enqMessage"
                    name="message"
                    rows={5}
                    required
                    placeholder="Type your message here..."
                  />
                </div>

                <button type="submit" className="submit-btn">
                  <span className="btn-text">Send Message</span>
                  <span className="btn-loading" style={{ display: "none" }}>
                    Sending...
                  </span>
                </button>

                {formMessage && (
                  <div
                    className="form-message success"
                    id="formMessage"
                    style={{ display: "block" }}
                  >
                    {formMessage}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
