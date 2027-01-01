"use client";

import React, { useState } from "react";
import { sendDirectEmail } from "@/lib/sendEmail";

export default function GiveClient() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const copyToClipboard = (text: string, key: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2000);
      });
    }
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
      subject: "Giving Enquiry - Church of Christ, Lawanson",
      fields,
    });
    setIsSending(false);
    if (result.ok) {
      setFormError(false);
      setFormMessage("Your giving enquiry has been sent successfully.");
      form.reset();
    } else {
      setFormError(true);
      setFormMessage(result.error || "Unable to send message. Please try again.");
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="page-hero">
        <img
          src="/assets/Images/giving.png"
          alt="Giving"
          className="page-hero-image"
        />
        <div className="page-hero-content">
          <h1>Giving</h1>
          <p className="page-tagline">
            Worship the Lord with your substance. Your giving fuels our mission
            to reach Lagos and beyond with the message of truth.
          </p>
        </div>
      </section>

      {/* Scripture Quote */}
      <section className="scripture-section">
        <div className="container">
          <div className="quote-box-large">
            <blockquote>
              &ldquo;Each of you should give what you have decided in your heart
              to give, not reluctantly or under compulsion, for God loves a
              cheerful giver.&rdquo;
            </blockquote>
            <cite>2 Corinthians 9:7</cite>
          </div>
        </div>
      </section>

      {/* Giving Options Grid */}
      <section className="section" id="ways-to-support">
        <div className="container">
          <div className="giving-options">
            <div className="section-header-center">
              <h2>Ways to Support</h2>
            </div>
            <div className="giving-grid">
              {/* Church Projects */}
              <div className="giving-card">
                <h3>Church Projects</h3>
                <p>
                  Supporting our ongoing building projects, infrastructure
                  development, and community outreach initiatives.
                </p>
                <div className="account-box">
                  <img
                    src="/assets/Images/UBA-logo.png"
                    alt="UBA"
                    className="bank-logo"
                  />
                  <div className="account-row">
                    <span className="account-label">Bank Name</span>
                    <span className="account-value">
                      United Bank for Africa
                    </span>
                  </div>

                  <div className="account-row-divider" />

                  <div className="account-row">
                    <span className="account-label">Account Number</span>
                    <span className="account-number">2016866362</span>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => copyToClipboard("2016866362", "projects")}
                      title="Copy"
                    >
                      <span>
                        {copiedKey === "projects" ? "copied!" : "copy"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Preacher's Support */}
              <div className="giving-card featured">
                <h3>Preacher&apos;s Support</h3>
                <p>
                  Monthly support and quarterly contributions to sustain our
                  minister and his family.
                </p>
                <div className="account-box light">
                  <img
                    src="/assets/Images/UBA-logo.png"
                    alt="UBA"
                    className="bank-logo"
                  />
                  <div className="account-row">
                    <span className="account-label">Bank Name</span>
                    <span className="account-value">
                      United Bank for Africa
                    </span>
                  </div>

                  <div className="account-row-divider" />

                  <div className="account-row">
                    <span className="account-label">Account Number</span>
                    <span className="account-number-white">2081538913</span>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="copy-btn accent"
                      onClick={() => copyToClipboard("2081538913", "preacher")}
                      title="Copy"
                    >
                      <span>
                        {copiedKey === "preacher" ? "copied!" : "copy"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Gospel & Needy */}
              <div className="giving-card" id="gospel-needy">
                <h3>Gospel &amp; Needy</h3>
                <p>
                  Evangelism support <strong>1st Sundays</strong> and
                  Benevolence Support <strong>3rd Sundays</strong>.
                </p>

                <div className="account-box">
                  <img
                    src="/assets/Images/UBA-logo.png"
                    alt="UBA"
                    className="bank-logo"
                  />
                  <div className="account-row">
                    <span className="account-label">Bank Name</span>
                    <span className="account-value">
                      United Bank for Africa
                    </span>
                  </div>

                  <div className="account-row-divider" />

                  <div className="account-row">
                    <span className="account-label">Account Number</span>
                    <span className="account-number">2016866362</span>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => copyToClipboard("2016866362", "gospel")}
                      title="Copy"
                    >
                      <span>
                        {copiedKey === "gospel" ? "copied!" : "copy"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Giving Methods */}
      <section className="section">
        <div className="container">
          <div className="alt-giving">
            <h2>Other Ways to Give</h2>
            <div className="alt-grid">
              <div className="alt-card">
                <img
                  src="/assets/Images/mobile-transfer.png"
                  alt="Mobile Transfer"
                  className="bank-logo"
                />
                <h4>Mobile Transfer</h4>
                <p>
                  Use your banking app to transfer to any of the account numbers
                  above.
                </p>
              </div>
              <div className="alt-card">
                <img
                  src="/assets/Images/cash-envelope.png"
                  alt="Cash Envelope"
                  className="bank-logo"
                />
                <h4>Cash Envelope</h4>
                <p>
                  Place cash in offering envelopes available at the usher&apos;s
                  stand during service.
                </p>
              </div>
              <div className="alt-card">
                <img
                  src="/assets/Images/benevolence-box.png"
                  alt="Benevolence Box"
                  className="bank-logo"
                />
                <h4>Benevolence Box</h4>
                <p>
                  Place cash in benevolence boxes available at the entrance of
                  the church hall anyday and anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section">
        <div className="container">
          <div className="giving-enquiry-section" id="enquiry">
            <div className="giving-enquiry-info-left">
              <div className="giving-enquiry-info">
                <h2>Questions About Giving?</h2>
                <p className="giving-enquiry-subtitle">
                  Have questions about our projects or want to know more about
                  stewardship? We&apos;re here to help.
                </p>
              </div>

              <div className="giving-map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.1234567890123!2d3.123456789012345!3d6.123456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMDcnMjQuNCJOIDPCsDA3JzI0LjQiRQ!5e0!3m2!1sen!2sng!4v1234567890123!5m2!1sen!2sng"
                  width="100%"
                  height="100%"
                  className="iframe-no-border"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Church of Christ Lawanson Map"
                />
              </div>

              <div className="giving-contact-details">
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
                      <option value="projects">Church Projects</option>
                      <option value="pledge">Make a Pledge</option>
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
                  <span className="btn-loading">Sending...</span>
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
