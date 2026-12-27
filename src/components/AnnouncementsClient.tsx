"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import bulletinData from "@/data/bulletin-data.json";

const WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycby59-kv14rD3lhbZ7M1WT-DYws8HS8Puzot35-E0-FklLgS87HcojE664ph9D_sPfO0/exec";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function getOrdinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function getMostRecentSunday(date: Date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() - d.getDay());
  return d;
}

function formatBulletinFileName(date: Date) {
  return `Church Bulletin - ${getOrdinal(date.getDate())} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}.pdf`;
}

function formatEditionDate(date: Date) {
  return `${MONTH_NAMES[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()} Edition`;
}

export default function AnnouncementsClient() {
  const [editionText, setEditionText] = useState("March 2026 Edition");
  const [currentFileName, setCurrentFileName] = useState(
    "Church Bulletin - Latest.pdf"
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("Loading Bulletin");
  const [modalFilename, setModalFilename] = useState("");
  const [modalSubtitle, setModalSubtitle] = useState(
    "Locating your bulletin and opening it in a new tab..."
  );
  const [progress, setProgress] = useState(0);
  const [progressDone, setProgressDone] = useState(false);
  const [showErrorActions, setShowErrorActions] = useState(false);

  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const sunday = getMostRecentSunday(new Date());
    setEditionText(formatEditionDate(sunday));
    setCurrentFileName(formatBulletinFileName(sunday));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && modalOpen) {
        closeBulletinModal();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  useEffect(() => {
    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const stopProgressAnimation = () => {
    if (progressTimerRef.current) {
      clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
  };

  const closeBulletinModal = () => {
    stopProgressAnimation();
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setModalOpen(false);
  };

  const startProgressAnimation = () => {
    stopProgressAnimation();
    setProgress(8);
    setProgressDone(false);
    progressTimerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 88) {
          stopProgressAnimation();
          return prev;
        }
        return Math.min(88, prev + (prev < 45 ? 10 : prev < 75 ? 5 : 2));
      });
    }, 180);
  };

  const openBulletin = async (fileName: string, shouldDownload: boolean) => {
    setModalTitle(shouldDownload ? "Preparing Download" : "Loading Bulletin");
    setModalFilename(fileName);
    setModalSubtitle(
      shouldDownload
        ? "Preparing your PDF download from the church archive..."
        : "Locating your bulletin and opening it in a new tab..."
    );
    setShowErrorActions(false);
    setModalOpen(true);
    startProgressAnimation();

    const newTab = shouldDownload ? null : window.open("about:blank", "_blank");
    if (newTab) {
      newTab.document.write(
        '<p style="font-family: sans-serif; padding: 24px; color: #1a237e;">Loading bulletin...</p>'
      );
    }

    try {
      const response = await fetch(
        `${WEB_APP_URL}?name=${encodeURIComponent(fileName)}`
      );
      const result = (await response.text()).trim();

      if (result.startsWith("http")) {
        stopProgressAnimation();
        setProgress(100);
        setProgressDone(true);

        if (shouldDownload) {
          const match = result.match(/\/d\/([a-zA-Z0-9_-]+)/);
          const downloadUrl = match
            ? `https://drive.google.com/uc?export=download&id=${match[1]}`
            : result;
          setModalSubtitle("Your download is starting now.");

          const link = document.createElement("a");
          link.href = downloadUrl;
          link.download = fileName;
          link.target = "_blank";
          link.rel = "noopener";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          closeTimerRef.current = setTimeout(closeBulletinModal, 900);
        } else if (newTab) {
          setModalSubtitle("Opening bulletin in a new tab...");
          newTab.location.replace(result);
          closeTimerRef.current = setTimeout(closeBulletinModal, 450);
        }
      } else {
        stopProgressAnimation();
        if (newTab) newTab.close();
        setModalTitle("Bulletin Not Found");
        setModalSubtitle(
          "This week's bulletin may still be uploading. You can open the full archive folder to browse all bulletins."
        );
        setShowErrorActions(true);
      }
    } catch {
      stopProgressAnimation();
      if (newTab) newTab.close();
      setModalTitle("Unable to Load Bulletin");
      setModalSubtitle(
        "Could not connect to the bulletin server. Please try again or open the archive folder directly."
      );
      setShowErrorActions(true);
    }
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <img
          src="/assets/Images/hero-announcements.png?v=2"
          alt="Warm-lit wooden church notice board with announcement cards"
          className="page-hero-image"
        />
        <div className="page-hero-content">
          <h1>Announcements &amp; Bulletin</h1>
          <p className="page-tagline">
            Stay informed, engaged and connected with our community through
            weekly services, programs and ministry activities.
          </p>
        </div>
      </section>

      {/* Current Bulletin Card */}
      <section className="section">
        <div className="container">
          <div className="bulletin-highlight">
            <div className="bulletin-card">
              <div className="bulletin-info">
                <div className="bulletin-badges">
                  <span className="badge badge-primary" id="currentBulletinEdition">
                    {editionText}
                  </span>
                  <span className="badge badge-success">Active</span>
                </div>
                <h2>Theme: &ldquo;{bulletinData.quarterTheme}&rdquo;</h2>
                <p className="bulletin-desc">
                  Here is the Announcement bulletin for this week. In this
                  bulletin, you would find the following information:
                </p>
                <ul className="bulletin-features">
                  <li>
                    <img
                      src="/assets/svgs/icons/check.svg"
                      alt=""
                      className="icons"
                    />{" "}
                    Order of Service
                  </li>
                  <li>
                    <img
                      src="/assets/svgs/icons/check.svg"
                      alt=""
                      className="icons"
                    />{" "}
                    Weekly Activities Schedule
                  </li>
                  <li>
                    <img
                      src="/assets/svgs/icons/check.svg"
                      alt=""
                      className="icons"
                    />{" "}
                    Stewards &amp; Ushers List
                  </li>
                  <li>
                    <img
                      src="/assets/svgs/icons/check.svg"
                      alt=""
                      className="icons"
                    />{" "}
                    Correspondence and so on...
                  </li>
                </ul>
                <div className="bulletin-actions">
                  <button
                    type="button"
                    className="btn btn-light"
                    id="viewCurrentBulletinBtn"
                    onClick={() => openBulletin(currentFileName, false)}
                  >
                    View Bulletin
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    id="downloadCurrentBulletinBtn"
                    onClick={() => openBulletin(currentFileName, true)}
                  >
                    Download PDF
                  </button>
                </div>
              </div>
              <div className="bulletin-cover">
                <img
                  src="/assets/svgs/icons/PDF_icon.svg"
                  alt="Current Bulletin Cover"
                  className="bulletin-cover-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ministry Dashboard */}
      <section className="section">
        <div className="container">
          <div className="dashboard">
            <div className="section-header">
              <h2>Ministry Dashboard</h2>
            </div>
            <div className="dashboard-grid">
              <div className="dashboard-left">
                {/* Financial Matters */}
                <div className="dashboard-card">
                  <div className="card-header">
                    <img
                      src="/assets/Images/finance.png"
                      alt="Financial Matters"
                      className="dashboard-image"
                    />
                  </div>
                  <h3>Financial Matters</h3>
                  <div className="progress-block">
                    <div className="progress-header">
                      <span>Church Bus</span>
                      <span>
                        Goal: <span className="amount">₦25,000,000</span>
                      </span>
                    </div>
                    <div
                      className="progress-container"
                      hidden
                      style={{ display: "none" }}
                    >
                      <div className="progress-bar">
                        <div className="bus-progress-fill" />
                      </div>
                      <p className="progress-text">10% Complete</p>
                    </div>
                  </div>

                  <div className="progress-block">
                    <div className="progress-header">
                      <span>Church Building Restoration</span>
                      <span>
                        Goal: <span className="amount">₦20,000,000</span>
                      </span>
                    </div>
                    <div
                      className="progress-container"
                      hidden
                      style={{ display: "none" }}
                    >
                      <div className="progress-bar">
                        <div className="hall-progress-fill" />
                      </div>
                      <p className="progress-text">60% Complete</p>
                    </div>
                  </div>

                  <div className="progress-block">
                    <div className="progress-header">
                      <span>Solar Grid</span>
                      <span>
                        Goal: <span className="amount">₦10,000,000</span>
                      </span>
                    </div>
                    <div
                      className="progress-container"
                      hidden
                      style={{ display: "none" }}
                    >
                      <div className="progress-bar">
                        <div className="solar-progress-fill" />
                      </div>
                      <p className="progress-text">25% Complete</p>
                    </div>
                  </div>

                  <div className="progress-block">
                    <div className="progress-header">
                      <span>Priesthood Furniture Upgrade</span>
                      <span>
                        Goal: <span className="amount">₦500,000</span>
                      </span>
                    </div>
                    <div
                      className="progress-container"
                      hidden
                      style={{ display: "none" }}
                    >
                      <div className="progress-bar">
                        <div className="priesthood-progress-fill" />
                      </div>
                      <p className="progress-text">60% Complete</p>
                    </div>
                  </div>
                  <p className="quote">
                    &ldquo;God loves a cheerful giver.&rdquo; Thanks to all
                    contributors!
                  </p>
                  <Link href="/give#ways-to-support" className="btn btn-light">
                    Kindly Contribute
                  </Link>
                </div>

                {/* Cooperative Ministry */}
                <div className="dashboard-card">
                  <div className="card-header">
                    <img
                      src="/assets/Images/cooperative.png"
                      alt="Unique Royal Cooperative"
                      className="dashboard-image"
                    />
                  </div>
                  <h3>Unique Royal Cooperative</h3>
                  <p>
                    Join our cooperative society to support church projects and
                    member empowerment initiatives.
                  </p>
                  <a href="#" className="btn btn-small btn-outline">
                    Learn More &amp; Apply
                  </a>
                </div>
              </div>

              {/* Upcoming Events */}
              <div className="dashboard-card">
                <div className="card-header">
                  <img
                    src="/assets/Images/events.png"
                    alt="Upcoming Events"
                    className="dashboard-image"
                  />
                </div>
                <h3>Events/Matters To Remember</h3>
                <ul className="event-list">
                  {bulletinData.upcomingEvents.map((ev, idx) => (
                    <li key={`${ev.title}-${idx}`}>
                      <img
                        src={ev.image}
                        alt={ev.alt}
                        className="event-image"
                      />
                      <div className="event-contents">
                        <div className="event-date">
                          <span className="month">{ev.month}</span>
                          <span className="day">{ev.day}</span>
                        </div>
                        <div className="event-details">
                          <p className="event-title">{ev.title}</p>
                          <p className="event-location">{ev.location}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sermon Schedule Table */}
      <section className="section" id="sermons">
        <div className="container">
          <div className="sermon-schedule">
            <div className="schedule-section">
              <div className="section-header">
                <h2>Upcoming Sermon Schedule</h2>
              </div>
              <div className="schedule-table-wrapper">
                <table className="schedule-table">
                  <thead>
                    <tr>
                      <th className="tr-date">Date</th>
                      <th>Sermon Title</th>
                      <th>Speaker</th>
                      <th className="tr-scrpture">Scripture</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bulletinData.sermonSchedule.map((row, idx) => (
                      <tr key={`${row.date}-${idx}`}>
                        <td className="date-cell">{row.date}</td>
                        <td className="title-cell">{row.title}</td>
                        <td>{row.speaker}</td>
                        <td className="scripture">{row.scripture}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Schedule Table */}
      <section className="section" id="teachings">
        <div className="container">
          <div className="teaching-schedule">
            <div className="schedule-section">
              <div className="section-header">
                <h2>Upcoming Teaching Schedule</h2>
              </div>
              <div className="schedule-table-wrapper">
                <table className="schedule-table">
                  <thead>
                    <tr>
                      <th className="tr-date">Date</th>
                      <th>Teaching Program</th>
                      <th>Teacher</th>
                      <th className="tr-scrpture">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bulletinData.teachingSchedule.map((row, idx) => (
                      <tr key={`${row.date}-${idx}`}>
                        <td className="date-cell">{row.date}</td>
                        <td className="title-cell">{row.program}</td>
                        <td>{row.teacher}</td>
                        <td className="scripture">{row.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Important Notes */}
          <div className="notes-section">
            <div className="notes-box">
              <div className="notes-content">
                <h3>Important Notes &amp; Reminders</h3>
                <div className="notes-grid">
                  {bulletinData.importantNotes.map((note, idx) => (
                    <div className="note-item" key={`${note.title}-${idx}`}>
                      <span className="bullet">&bull;</span>
                      <div className="note-content">
                        <h4>{note.title}</h4>
                        <p>{note.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bulletin Loading / Download Popup Modal */}
      {modalOpen && (
        <div
          className="bulletin-modal-backdrop is-open"
          id="bulletinModalBackdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bulletinModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBulletinModal();
          }}
        >
          <div className="bulletin-modal">
            <div className="bulletin-modal-icon">
              <img src="/assets/svgs/icons/PDF_icon.svg" alt="PDF" />
            </div>
            <h3 id="bulletinModalTitle">{modalTitle}</h3>
            <p className="bulletin-modal-filename" id="bulletinModalFilename">
              {modalFilename}
            </p>
            <p className="bulletin-modal-subtitle" id="bulletinModalSubtitle">
              {modalSubtitle}
            </p>
            <div className="bulletin-progress-track">
              <div
                className="bulletin-progress-bar"
                id="bulletinProgressBar"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="bulletin-modal-status" id="bulletinModalStatus">
              {progressDone ? "100%" : `${progress}%`}
            </p>
            <div className="bulletin-modal-actions" id="bulletinModalActions">
              {showErrorActions && (
                <a
                  href="https://drive.google.com/drive/folders/1i6CN_u6UD0qMKGv_k7OxYpBubVxwYP9H?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light"
                >
                  Open Archive Folder
                </a>
              )}
              <button
                type="button"
                className="btn btn-outline"
                id="bulletinModalCloseBtn"
                onClick={closeBulletinModal}
              >
                {showErrorActions ? "Close" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
