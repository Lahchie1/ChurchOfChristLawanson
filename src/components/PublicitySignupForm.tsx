"use client";

import React, { useState } from "react";
import { sendDirectEmail } from "@/lib/sendEmail";

export default function PublicitySignupForm() {
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [pendingDetails, setPendingDetails] = useState<{
    name: string;
    email: string;
    area: string;
    formEl: HTMLFormElement;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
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

    setFormError(false);
    setFormMessage("");
    setPendingDetails({ name, email, area, formEl });
  };

  const confirmAndSend = async () => {
    if (!pendingDetails) return;
    const { name, email, area, formEl } = pendingDetails;
    setPendingDetails(null);
    setIsSending(true);
    setFormError(false);
    setFormMessage("Sending your application...");

    const result = await sendDirectEmail({
      subject: `Publicity Ministry Application - ${name}`,
      fields: {
        "Full Name": name,
        "Email Address": email,
        "Area of Interest": area,
        Ministry: "Publicity Ministry",
      },
    });
    setIsSending(false);
    if (result.ok) {
      setFormError(false);
      setFormMessage("Your Publicity Ministry application has been sent successfully.");
      formEl.reset();
    } else {
      setFormError(true);
      setFormMessage(
        result.error || "Unable to send application. Please try again."
      );
    }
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
            <option value="PowerPoint Design">PowerPoint Design</option>
            <option value="PowerPoint Presentation">PowerPoint Presentation</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <button type="submit" className="btn btn-light btn-full" disabled={isSending}>
          {isSending ? "Sending..." : "Send Application"}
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

      {pendingDetails && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="publicityConfirmTitle"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(13, 22, 66, 0.55)",
            backdropFilter: "blur(4px)",
            zIndex: 3000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPendingDetails(null);
          }}
        >
          <div
            style={{
              background: "var(--white)",
              color: "var(--text)",
              borderRadius: "12px",
              padding: "1.5rem",
              maxWidth: "420px",
              width: "100%",
              boxShadow: "0 20px 45px rgba(0, 0, 0, 0.25)",
            }}
          >
            <h3
              id="publicityConfirmTitle"
              style={{ color: "var(--primary)", marginBottom: "0.75rem", fontSize: "1.2rem" }}
            >
              Confirm Application Details
            </h3>
            <p style={{ color: "var(--text-light)", marginBottom: "1rem", fontSize: "0.92rem" }}>
              Please verify your details before we submit your application:
            </p>
            <div
              style={{
                background: "var(--light-blue)",
                borderRadius: "8px",
                padding: "0.9rem 1rem",
                marginBottom: "1.25rem",
                fontSize: "0.92rem",
                lineHeight: 1.6,
              }}
            >
              <div>
                <strong>Full Name:</strong> {pendingDetails.name}
              </div>
              <div>
                <strong>Email Address:</strong> {pendingDetails.email}
              </div>
              <div>
                <strong>Area of Interest:</strong> {pendingDetails.area}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => setPendingDetails(null)}
              >
                Edit Details
              </button>
              <button
                type="button"
                className="btn btn-light"
                style={{ flex: 1 }}
                onClick={confirmAndSend}
              >
                Confirm &amp; Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
