"use client";

import React, { useState } from "react";

const LEADERSHIP_TEAM = [
  { initials: "EA", name: "Bro. Ema Akpan", role: "Church Secretary" },
  { initials: "GA", name: "Bro. Grant Amanze", role: "Finance Co-ordinator" },
  { initials: "BN", name: "Bro. Benjamin Nwafor", role: "Evangelism Co-ordinator" },
  { initials: "ES", name: "Sis. Ekaette Idong Stephen", role: "Sisters Co-ordinator" },
  { initials: "NA", name: "Sis. Nsisong Ema Akpan", role: "Health Ministry Co-ordinator" },
  { initials: "MN", name: "Bro. Moses Nduka", role: "Maintenance and Infrastructure Co-ordinator" },
  { initials: "AN", name: "Bro. Aniekan Ntuen", role: "Singles Co-ordinator" },
  { initials: "NS", name: "Bro. Nelson Simeon", role: "Youth Co-ordinator" },
  { initials: "UE", name: "Bro. Ud'obong Eka", role: "Publicity Co-ordinator" },
  { initials: "BN", name: "Bro. Benjamin Nwafor", role: "Children Co-ordinator" },
];

const ZONAL_LEADERS = [
  { initials: "MN", name: "Bro. Moses Nduka", zone: "Ashimowo Bakare Zone" },
  { initials: "AE", name: "Bro. Aniefiok Essien", zone: "Odubiyi Zone" },
  { initials: "SU", name: "Bro. Samuel Udoh", zone: "Itire / Odo Zone" },
  { initials: "EI", name: "Bro. Emmanuel Ibok", zone: "Mushin Zone" },
  { initials: "JC", name: "Bro. Josiah Chikwendu", zone: "Ilasa Zone" },
  { initials: "AN", name: "Bro. Aniekan Ntuen", zone: "Aguda Zone" },
  { initials: "GA", name: "Bro. Grant Amanze", zone: "Karounwi Zone" },
  { initials: "IU", name: "Bro. Ifiok Udofia", zone: "Oduduwa Zone" },
  { initials: "AU", name: "Bro. Akan Udoh", zone: "Ijesha 1 Zone" },
  { initials: "GA", name: "Bro. Godswill Archibong", zone: "Ojuelegba Zone" },
  { initials: "CN", name: "Bro. Chinwendu Nnantah", zone: "Lawanson Zone" },
  { initials: "TM", name: "Bro. Temisa Mamuyovwi", zone: "Ijesha 2 Zone" },
  { initials: "EA", name: "Bro. Etim Asuquo", zone: "Johnson Zone" },
  { initials: "KN", name: "Bro. Kingsley Ntuen", zone: "Ijegun / Ikotun Zone" },
];

export default function LeadersClient() {
  const [activeTab, setActiveTab] = useState<"leadership" | "zonal">("leadership");

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <img
          src="/assets/Images/hero-leaders.png"
          alt="Wooden church pulpit with open Bible in warm sanctuary light"
          className="page-hero-image"
        />
        <div className="page-hero-content">
          <h1>Church Leaders</h1>
          <p className="page-tagline">
            Meet the dedicated servants leading and directing the Church of
            Christ, Lawanson with faith, wisdom, and love.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container">
          {/* Sub Navigation */}
          <div className="leaders-subnav">
            <button
              type="button"
              className={`leaders-tab-btn${activeTab === "leadership" ? " active" : ""}`}
              onClick={() => setActiveTab("leadership")}
            >
              Leadership Team
            </button>
            <button
              type="button"
              className={`leaders-tab-btn${activeTab === "zonal" ? " active" : ""}`}
              onClick={() => setActiveTab("zonal")}
            >
              Zonal Leaders
            </button>
          </div>

          {/* Leadership Team */}
          <div
            id="leadership"
            className={`leaders-tab-content${activeTab === "leadership" ? " active" : ""}`}
          >
            <div className="leaders-grid">
              {LEADERSHIP_TEAM.map((leader, idx) => (
                <div className="leader-card" key={`${leader.name}-${idx}`}>
                  <div className="leader-avatar" aria-hidden="true">
                    {leader.initials}
                  </div>
                  <div className="leader-info">
                    <h3>{leader.name}</h3>
                    <p>{leader.role}</p>
                  </div>
                  <div className="leaders-contact" hidden>
                    <img
                      src="/assets/svgs/icons/whatsapp.svg"
                      alt=""
                      className="leaders-contact-icon-1"
                    />
                    <img
                      src="/assets/svgs/icons/phone.svg"
                      alt=""
                      className="leaders-contact-icon-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Zonal Leaders */}
          <div
            id="zonal"
            className={`leaders-tab-content${activeTab === "zonal" ? " active" : ""}`}
          >
            <div className="zonal-leaders-grid">
              {ZONAL_LEADERS.map((leader, idx) => (
                <div className="leader-card" key={`${leader.zone}-${idx}`}>
                  <div className="leader-avatar" aria-hidden="true">
                    {leader.initials}
                  </div>
                  <div className="leader-info">
                    <h3>{leader.name}</h3>
                    <p>{leader.zone}</p>
                  </div>
                  <div className="leaders-contact" hidden>
                    <img
                      src="/assets/svgs/icons/whatsapp.svg"
                      alt=""
                      className="leaders-contact-icon-1"
                    />
                    <img
                      src="/assets/svgs/icons/phone.svg"
                      alt=""
                      className="leaders-contact-icon-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Connect With Our Preacher */}
      <section className="section">
        <div className="container">
          <div className="connect">
            <div className="connect-info">
              <h2>Connect With Our Preacher</h2>
              <p>
                Have questions or need spiritual guidance? Our preacher is here
                to support you on your faith journey. Reach out today.
              </p>
            </div>
            <div className="connect-btn">
              <a
                href="https://wa.me/2348069553181?text=Hello%20Bro.%20Ogbu%20Otola%2C%20my%20name%20is%20(generate%20name%20of%20sender).%20I%20am%20reaching%20out%20for%20spiritual%20guidance."
                target="_blank"
                rel="noopener"
                className="btn btn-light"
              >
                Reach Out Today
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
      </section>
    </>
  );
}
