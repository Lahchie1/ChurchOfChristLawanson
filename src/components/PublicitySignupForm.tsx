"use client";

import React, { useState } from "react";

export default function PublicitySignupForm() {
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const area = (data.get("area") || "").toString().trim();

    if (!name || !email || !area) {
      setFormError(true);
      setFormMessage(
        "Please fill in your Full Name, Email Address, and Area of Interest before sending."
      );
      return;
    }

    const confirmed = window.confirm(
      `Please confirm your details before sending:\n\nFull Name: ${name}\nEmail: ${email}\nArea of Interest: ${area}`
    );
    if (!confirmed) {
      return;
    }

    setFormError(false);
    const subject = encodeURIComponent(
      `Publicity Ministry Application - ${name}`
    );
    const body = encodeURIComponent(
      `Hello,\n\nI would like to join the Publicity Ministry at Church of Christ, Lawanson.\n\nFull Name: ${name}\nEmail Address: ${email}\nArea of Interest: ${area}\n\nThank you and God bless.`
    );
    window.location.href = `mailto:josiahchikwendu@gmail.com?subject=${subject}&body=${body}`;
    setFormMessage(
      "Opening your email app to send your application to josiahchikwendu@gmail.com..."
    );
  };

  return (
    <div className="sign-up-card">
      <h4>Quick Sign Up</h4>
      <form className="sign-up-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="form-input"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          className="form-input"
          required
        />
        <div className="form-group form-group--no-margin">
          <select name="area" defaultValue="" required>
            <option value="" disabled>
              Area of Interest
            </option>
            <option value="Video Production">Video Production</option>
            <option value="Social Media">Social Media</option>
            <option value="Graphic Design">Graphic Design</option>
            <option value="Audio/Sound">Audio/Sound</option>
          </select>
        </div>
        <button type="submit" className="btn btn-light btn-full">
          Send Application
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
          style={{ display: "block", marginTop: "0.75rem" }}
        >
          {formMessage}
        </div>
      )}
    </div>
  );
}
