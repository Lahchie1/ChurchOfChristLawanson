"use client";

import React, { useEffect, useRef, useState } from "react";

export default function MinisterClient() {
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
          src="/assets/Images/hero-minister.jpg"
          alt="Study desk with open Bible and warm desk lamp"
          className="page-hero-image"
        />
        <div className="page-hero-content">
          <h1>Meet Our Minister</h1>
          <p className="page-tagline">
            The great tool God is using to expose the church to The Truth and
            helping us to worship in His Spirit.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container">
          <div className="minister-profile">
            <div className="minister-summary">
              <div className="minister-summary-info">
                <div className="minister-avatar">
                  <img
                    src="/assets/Images/minister.png"
                    alt="Bro. Ogbu Otola"
                    className="minister-image"
                  />
                </div>
                <h2>Bro. Ogbu Otola</h2>
                <div className="minister-title">Our Minister</div>
                <div className="minister-service">Serving since 2018</div>
              </div>
              <div className="minister-summary-button">
                <div
                  className={`contact-fab${fabOpen ? " is-open" : ""}`}
                  id="contactFab"
                  ref={fabRef}
                >
                  <button
                    type="button"
                    className={`btn btn-light contact-fab-toggle${fabOpen ? " selected" : ""}`}
                    aria-label="Open contact options"
                    aria-expanded={fabOpen}
                    onClick={(e) => {
                      e.preventDefault();
                      setFabOpen((prev) => !prev);
                    }}
                  >
                    <img
                      src="/assets/svgs/icons/phone.svg"
                      alt=""
                      className="contact-icon"
                    />
                    Contact
                  </button>

                  <div className="contact-fab-options">
                    <a
                      href="tel:+2348069553181"
                      className="contact-fab-option call-option"
                      aria-label="Call minister"
                      title="Call"
                    >
                      <img
                        src="/assets/svgs/icons/phone.svg"
                        alt="Call"
                        className="call-icon"
                      />
                    </a>

                    <a
                      href="https://wa.me/2348069553181?text=Hello%20Bro.%20Ogbu%20Otola%2C%20my%20name%20is%20%5BYour%20Name%5D.%20I%20am%20reaching%20out%20to%20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-fab-option whatsapp-option"
                      aria-label="WhatsApp minister"
                      title="WhatsApp"
                    >
                      <img
                        src="/assets/svgs/icons/whatsapp.svg"
                        alt="WhatsApp"
                        className="icon"
                      />
                    </a>
                  </div>
                </div>

                <a
                  href="https://wa.me/2348069553181?text=Hello%20Bro.%20Ogbu%20Otola%2C%20my%20name%20is%20%5BYour%20Name%5D.%20I%20am%20reaching%20out%20to%20"
                  className="btn btn-primary share"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src="/assets/svgs/icons/share-nodes.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="icon cta-icon"
                  />{" "}
                  Share
                </a>
              </div>
            </div>

            <div className="minister-info">
              <div className="bio-title">
                <h2>Biography</h2>
              </div>
              <div className="minister-bio">
                <p>
                  Evang. Ogbu Otola is the dedicated Minister of the Church of
                  Christ, Lawanson. He faithfully leads Bible classes, and
                  oversees the spiritual growth of the congregation.
                </p>
                <p>
                  Through his leadership and teaching, Bro. Otola guides our
                  congregation in understanding and applying God&apos;s Word to
                  daily life. He is committed to preaching the gospel as it is,
                  without compromise or alteration.
                </p>
                <p>
                  Bro. Otola leads our Wednesday General Bible Class and is
                  actively involved in all aspects of our church&apos;s ministry
                  and outreach efforts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connect CTA */}
      <section className="section">
        <div className="container">
          <div className="connect">
            <div className="connect-info">
              <h2>Growing in the Word</h2>
              <p>
                Explore Bible studies, sermon outlines, and Sunday teachings
                from our minister and brethren, or join our live broadcasts on
                YouTube.
              </p>
            </div>
            <div className="connect-btn">
              <a href="/resources" className="btn btn-light">
                Explore Sermons
                <img
                  src="/assets/svgs/icons/chevron-right.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="cta-icon"
                />
              </a>
              <a
                href="https://www.youtube.com/@coclawanson"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <img
                  src="/assets/svgs/icons/youtube.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="cta-icon"
                />
                Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
