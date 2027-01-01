"use client";

import React, { useEffect, useRef, useState } from "react";
import { getWatYear } from "@/lib/watTime";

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

function formatArchiveDate(date: Date) {
  return `${MONTH_NAMES[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

interface ArchiveItem {
  dateLabel: string;
  fileName: string;
}

export default function ResourcesClient() {
  const [archiveItems, setArchiveItems] = useState<ArchiveItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("Loading Bulletin");
  const [modalFilename, setModalFilename] = useState("");
  const [progress, setProgress] = useState(0);
  const [progressDone, setProgressDone] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const latestSunday = getMostRecentSunday(new Date());
    const items: ArchiveItem[] = [];
    for (let i = 1; i <= 3; i++) {
      const pastDate = new Date(latestSunday);
      pastDate.setDate(pastDate.getDate() - i * 7);
      items.push({
        dateLabel: formatArchiveDate(pastDate),
        fileName: formatBulletinFileName(pastDate),
      });
    }
    setArchiveItems(items);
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

  const openBulletin = async (fileName: string) => {
    setModalTitle("Loading Bulletin");
    setModalFilename(fileName);
    setShowFallback(false);
    setModalOpen(true);
    startProgressAnimation();

    try {
      const response = await fetch(
        `${WEB_APP_URL}?name=${encodeURIComponent(fileName)}`
      );
      const result = (await response.text()).trim();

      if (result.startsWith("http")) {
        stopProgressAnimation();
        setProgress(100);
        setProgressDone(true);
        const link = document.createElement("a");
        link.href = result;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        closeTimerRef.current = setTimeout(closeBulletinModal, 450);
      } else {
        stopProgressAnimation();
        setModalTitle("Bulletin Not Found");
        setShowFallback(true);
      }
    } catch {
      stopProgressAnimation();
      setModalTitle("Unable to Load Bulletin");
      setShowFallback(true);
    }
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <img
          src="/assets/Images/hero-resources.jpg"
          alt="Sermons & Teachings"
          className="page-hero-image"
        />
        <div className="page-hero-content">
          <h1>Sermons &amp; Teachings</h1>
          <p className="page-tagline">
            Deepen your faith with teachings, sermons, and study materials for
            your daily walk with Christ
          </p>
        </div>
      </section>

      {/* Hero Split Section */}
      <section className="section">
        <div className="container">
          <div className="hero-split">
            <div className="resources-hero-split">
              <img
                src="/assets/Images/grow-in-knowledge.png"
                alt="Church Resources"
                className="resources-image"
              />
              <div className="hero-content-box">
                <h2>Grow in Faith &amp; Knowledge</h2>
                <p>
                  Access our library of sermons, Bible study materials, and
                  spiritual growth resources designed to help you walk in divine
                  alignment with God&apos;s purpose for your life.
                </p>
                <div className="hero-actions">
                  <a
                    href="https://drive.google.com/drive/folders/1LnqOksVcymh_6FHkZxo0MuKDkLfCLtB0?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-light"
                  >
                    Explore Sermons
                    <img src="/assets/svgs/icons/chevron-right.svg" alt="" width={16} height={16} className="cta-icon" />
                  </a>
                  <a href="#study-guides" className="btn btn-primary">
                    Study Guides
                    <img src="/assets/svgs/icons/chevron-right.svg" alt="" width={16} height={16} className="cta-icon" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Theme Banner */}
      <section className="section">
        <div className="container">
          <div className="sermon-schedule">
            <div className="theme-banner-box">
              <img
                src="/assets/Images/slide2.png"
                alt="1st Quarter 2027 Theme - The Transformed Life"
                className="resources-image"
              />
              <div className="theme-content">
                <div className="theme-text">
                  <h2>{getWatYear()} Theme: The Transformed Life</h2>
                  <p>
                    Living Out God&apos;s Will, Reflecting Christ and Impacting
                    Our World &mdash; Rom. 12:1-2; 2 Cor. 3:18; Col. 3:1-17;
                    Eph. 4:22&ndash;24; Matth. 5:13-16; Philippians 2:5-11.
                  </p>
                </div>
                <a
                  href="https://drive.google.com/drive/folders/1LnqOksVcymh_6FHkZxo0MuKDkLfCLtB0?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  Get the Study Guide
                  <img src="/assets/svgs/icons/chevron-right.svg" alt="" width={16} height={16} className="cta-icon" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Study Categories */}
      <section className="section">
        <div className="container">
          <div className="study-categories">
            <div className="categories-section" id="study-guides">
              <h2>Study Categories</h2>
              <div className="categories-grid">
                <a
                  href="https://drive.google.com/drive/folders/1LnqOksVcymh_6FHkZxo0MuKDkLfCLtB0?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="category-card"
                >
                  <img
                    src="/assets/Images/sola-scriptura.png"
                    alt="Bible Studies"
                    className="summary-card-image--small"
                  />
                  <span className="cat-name">Bible Studies</span>
                </a>
                <a
                  href="https://drive.google.com/drive/folders/1JNqWlWRBppt1d3WmAzNVabL1X09KfZIW?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="category-card"
                >
                  <img
                    src="/assets/Images/audio-sermon.png"
                    alt="Audio Sermons"
                    className="summary-card-image--small"
                  />
                  <span className="cat-name">Audio Sermons</span>
                </a>
                <a
                  href="https://drive.google.com/drive/folders/1f1sSvrWOkciAfT2mnDXXqe5l9LiOqziH?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="category-card"
                >
                  <img
                    src="/assets/Images/article.png"
                    alt="Articles"
                    className="summary-card-image--small"
                  />
                  <span className="cat-name">Articles</span>
                </a>
                <a
                  href="https://drive.google.com/drive/folders/11kAMFFBVtKhZDtzCIGCr2jlqsyguiSre?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="category-card"
                >
                  <img
                    src="/assets/Images/children.png"
                    alt="Children"
                    className="summary-card-image--small"
                  />
                  <span className="cat-name">Children</span>
                </a>
                <a
                  href="https://drive.google.com/drive/folders/1X5bkQXCRut_rL3zwdf21tTAjhwaXN3WY?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="category-card"
                >
                  <img
                    src="/assets/Images/family.png"
                    alt="Family"
                    className="summary-card-image--small"
                  />
                  <span className="cat-name">Family</span>
                </a>
                <a
                  href="https://drive.google.com/drive/folders/1lk4z5mSasLlot2bNjYa6GE2VsxZp0fnN?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="category-card"
                >
                  <img
                    src="/assets/Images/newly-baptised.png"
                    alt="New Converts"
                    className="summary-card-image--small"
                  />
                  <span className="cat-name">New Converts</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Bulletins Archive */}
      <section className="section">
        <div className="container">
          <div className="archive">
            <div className="archive-header">
              <h2>Past Bulletins Archive</h2>
              <a
                href="https://drive.google.com/drive/folders/1i6CN_u6UD0qMKGv_k7OxYpBubVxwYP9H?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary archive-view-all"
              >
                View All
                <img src="/assets/svgs/icons/chevron-right.svg" alt="" width={16} height={16} className="cta-icon" />
              </a>
            </div>
            <div className="archive-grid">
              {archiveItems.map((item) => (
                <a
                  key={item.fileName}
                  href={`#${encodeURIComponent(item.fileName)}`}
                  className="archive-item"
                  onClick={(e) => {
                    e.preventDefault();
                    openBulletin(item.fileName);
                  }}
                >
                  <div className="archive-thumb">
                    <img
                      src="/assets/svgs/icons/PDF_icon.svg"
                      alt="Sunday Bulletin"
                      className="archive-icon"
                    />
                  </div>
                  <div className="archive-meta">
                    <p className="archive-date">{item.dateLabel}</p>
                    <span className="archive-cta">View PDF &rarr;</span>
                  </div>
                </a>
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
              <h2>Contact the Preacher</h2>
              <p>
                Our teachings and admonishing are deeply rooted in the doctrine
                of Christ. Do you have any questions or have a grey area you
                feel is left out in the course of your studies?
              </p>
            </div>
            <div className="connect-btn">
              <a
                href="https://wa.me/2348069553181?text=Hello%20Bro.%20Ogbu%20Otola%2C%20my%20name%20is%20%5BYour%20Name%5D.%20I%20am%20reaching%20out%20to%20ask%20a%20question%20about%20a%20biblical%20study."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light"
              >
                <img src="/assets/svgs/icons/phone.svg" alt="" width={16} height={16} className="contact-icon cta-icon" />
                <span>Contact Preacher</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bulletin Progress Modal */}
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
              <img src="/assets/svgs/icons/PDF_icon.svg" alt="" />
            </div>
            <h3 id="bulletinModalTitle">{modalTitle}</h3>
            <p className="bulletin-modal-filename" id="bulletinModalFilename">
              {modalFilename}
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
              {showFallback && (
                <a
                  href="https://drive.google.com/drive/folders/1i6CN_u6UD0qMKGv_k7OxYpBubVxwYP9H?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light"
                  id="bulletinModalFallbackLink"
                >
                  Open Bulletin Archive
                </a>
              )}
              <button
                type="button"
                className="btn btn-outline"
                id="bulletinModalCloseBtn"
                onClick={closeBulletinModal}
              >
                {showFallback ? "Close" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
