"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { sendDirectEmail } from "@/lib/sendEmail";

type TabType = "prayer" | "general" | "membership";

export default function ContactClient() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabType>("prayer");
  const [formMessages, setFormMessages] = useState<Record<TabType, string>>({
    prayer: "",
    general: "",
    membership: "",
  });

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab === "prayer" || tab === "general" || tab === "membership") {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleForm = async (e: React.FormEvent<HTMLFormElement>, type: TabType) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const fields: Record<string, string> = {};
    for (const [key, value] of data.entries()) {
      if (value && value.toString().trim() !== "") {
        fields[key] = value.toString().trim();
      }
    }
    const labels: Record<TabType, string> = {
      prayer: "Prayer Request",
      general: "General Enquiry",
      membership: "Membership Information Request",
    };
    setFormMessages((prev) => ({
      ...prev,
      [type]: "Sending your message...",
    }));
    const result = await sendDirectEmail({
      subject: `${labels[type] || "Contact Form"} - Church of Christ, Lawanson`,
      fields,
    });
    if (result.ok) {
      setFormMessages((prev) => ({
        ...prev,
        [type]: `Your ${labels[type].toLowerCase()} has been sent successfully.`,
      }));
      form.reset();
    } else {
      setFormMessages((prev) => ({
        ...prev,
        [type]: result.error || "Unable to send message. Please try again.",
      }));
    }
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <img
          src="/assets/Images/hero-contact.jpg"
          alt="Church guestbook and prayer cards on a wooden welcome table"
          className="page-hero-image"
        />
        <div className="page-hero-content">
          <h1>Contact Us</h1>
          <p className="page-tagline">
            Reach out to us at anytime, we are just the green button away from
            you.
          </p>
        </div>
      </section>

      {/* Enquiry Section */}
      <section className="section">
        <div className="container">
          <section className="enquiry-section" id="enquiry">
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
                      <p>08069553181, 07014950046, 07049172845</p>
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
                  <div className="contact-map-container">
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
                </div>
              </div>

              <div className="enquiry-form-wrapper">
                {/* Form Tabs */}
                <div className="form-tabs">
                  <button
                    type="button"
                    className={`tab-btn${activeTab === "prayer" ? " active" : ""}`}
                    onClick={() => setActiveTab("prayer")}
                  >
                    Prayer Request
                  </button>
                  <button
                    type="button"
                    className={`tab-btn${activeTab === "general" ? " active" : ""}`}
                    onClick={() => setActiveTab("general")}
                  >
                    General Enquiry
                  </button>
                  <button
                    type="button"
                    className={`tab-btn${activeTab === "membership" ? " active" : ""}`}
                    onClick={() => setActiveTab("membership")}
                  >
                    Membership Info
                  </button>
                </div>

                {/* Prayer Request Form */}
                <form
                  className={`enquiry-form${activeTab === "prayer" ? "" : " enquiry-form--hidden"}`}
                  id="prayerForm"
                  onSubmit={(e) => handleForm(e, "prayer")}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="prayerName">Your Name *</label>
                      <input
                        type="text"
                        id="prayerName"
                        name="name"
                        required
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="prayerPhone">Phone Number</label>
                      <input
                        type="tel"
                        id="prayerPhone"
                        name="phone"
                        placeholder="Optional - for follow up"
                      />
                    </div>
                  </div>
                  <div className="form-group full-width">
                    <label htmlFor="prayerRequest">Prayer Request *</label>
                    <textarea
                      id="prayerRequest"
                      name="request"
                      rows={5}
                      required
                      placeholder="Share your prayer request with us..."
                    />
                  </div>
                  <div className="form-group checkbox-group">
                    <label>
                      <input
                        type="checkbox"
                        name="confidential"
                        value="Yes"
                      />{" "}
                      <span>Keep this request confidential</span>
                    </label>
                  </div>
                  <button type="submit" className="submit-btn">
                    <span className="btn-text">Submit Prayer Request</span>
                    <span className="btn-loading">Sending...</span>
                  </button>
                  {formMessages.prayer && (
                    <div
                      className="form-message success"
                      id="prayerMessage"
                      style={{ display: "block" }}
                    >
                      {formMessages.prayer}
                    </div>
                  )}
                </form>

                {/* General Enquiry Form */}
                <form
                  className={`enquiry-form${activeTab === "general" ? "" : " enquiry-form--hidden"}`}
                  id="generalForm"
                  onSubmit={(e) => handleForm(e, "general")}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="genName">Your Name *</label>
                      <input
                        type="text"
                        id="genName"
                        name="name"
                        required
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="genEmail">Email Address *</label>
                      <input
                        type="email"
                        id="genEmail"
                        name="email"
                        required
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="genPhone">Phone Number</label>
                      <input
                        type="tel"
                        id="genPhone"
                        name="phone"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="genSubject">Subject *</label>
                      <select id="genSubject" name="subject" required>
                        <option value="">Select subject</option>
                        <option value="visit">Planning a Visit</option>
                        <option value="bible-study">Bible Study Request</option>
                        <option value="counseling">Counseling</option>
                        <option value="confidential">Confidential</option>
                        <option value="other">Other Enquiry</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group full-width">
                    <label htmlFor="genMessage">Message *</label>
                    <textarea
                      id="genMessage"
                      name="message"
                      rows={5}
                      required
                      placeholder="Type your message here..."
                    />
                  </div>
                  <button type="submit" className="submit-btn">
                    <span className="btn-text">Send Enquiry</span>
                    <span className="btn-loading">Sending...</span>
                  </button>
                  {formMessages.general && (
                    <div
                      className="form-message success"
                      id="generalMessage"
                      style={{ display: "block" }}
                    >
                      {formMessages.general}
                    </div>
                  )}
                </form>

                {/* Membership Form */}
                <form
                  className={`enquiry-form${activeTab === "membership" ? "" : " enquiry-form--hidden"}`}
                  id="membershipForm"
                  onSubmit={(e) => handleForm(e, "membership")}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="memName">Full Name *</label>
                      <input
                        type="text"
                        id="memName"
                        name="name"
                        required
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="memEmail">Email Address *</label>
                      <input
                        type="email"
                        id="memEmail"
                        name="email"
                        required
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="memPhone">Phone Number *</label>
                      <input
                        type="tel"
                        id="memPhone"
                        name="phone"
                        required
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="memStatus">Current Status *</label>
                      <select id="memStatus" name="status" required>
                        <option value="">Select status</option>
                        <option value="visitor">First-time Visitor</option>
                        <option value="regular">Regular Attendee</option>
                        <option value="transfer">
                          Transfer from Another COC
                        </option>
                        <option value="new-convert">New Convert</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group full-width">
                    <label htmlFor="memMessage">Tell us about yourself</label>
                    <textarea
                      id="memMessage"
                      name="message"
                      rows={4}
                      placeholder="Share your background and what brought you to our church..."
                    />
                  </div>
                  <button type="submit" className="submit-btn">
                    <span className="btn-text">Request Membership Info</span>
                    <span className="btn-loading">Sending...</span>
                  </button>
                  {formMessages.membership && (
                    <div
                      className="form-message success"
                      id="membershipMessage"
                      style={{ display: "block" }}
                    >
                      {formMessages.membership}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
