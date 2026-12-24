"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface TimelineEntry {
  year: string;
  title: string;
  summary: string;
  side: "left" | "right";
  detailParagraphs: string[];
}

const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    year: "1965",
    title: "Establishment of the Congregation",
    summary:
      "The Church of Christ, Lawanson was established on 24th December 1965, with its inaugural worship service held at No. 1 Ademuyiwa Street, Itire.",
    side: "left",
    detailParagraphs: [
      "The Church of Christ, Lawanson was established on 24th December 1965, with its inaugural worship service held at No. 1 Ademuyiwa Street, Itire. At the time, the congregation was known as the Church of Christ, Itire. The first worship service recorded an attendance of eight brethren, including the founding preacher, Bro. Etim Asuquo, all of whom came from the Surulere congregation.",
    ],
  },
  {
    year: "1966",
    title: "Survival During the Nigerian Crisis",
    summary:
      "Following the outbreak of the Nigerian crisis in 1966, the congregation lost its rented worship location when the property owner relocated.",
    side: "right",
    detailParagraphs: [
      "Following the outbreak of the Nigerian crisis in 1966, the congregation lost its rented worship location when the property owner relocated. The church subsequently moved its worship services to a Muslim school near Oba Itire, maintaining the same rental cost of £1 per month. This period demonstrated the resilience and determination of the young congregation.",
    ],
  },
  {
    year: "1968",
    title: "Growth Through a New Worship Facility",
    summary:
      "In 1968, the congregation secured a larger worship venue at No. 3A Ademuyiwa Street, Itire, at an annual rent of £72.",
    side: "left",
    detailParagraphs: [
      "In 1968, the congregation secured a larger worship venue at No. 3A Ademuyiwa Street, Itire, at an annual rent of £72. The relocation provided stability and contributed significantly to the numerical and spiritual growth of the church.",
    ],
  },
  {
    year: "1969",
    title: "First Church Planting Effort",
    summary:
      "A major milestone was achieved in 1969 when the congregation established the Church of Christ, Oba Onitire, now known as the Church of Christ, Itire, located at 16 Omoniyi Street, Itire.",
    side: "right",
    detailParagraphs: [
      "A major milestone was achieved in 1969 when the congregation established the Church of Christ, Oba Onitire, now known as the Church of Christ, Itire, located at 16 Omoniyi Street, Itire. This marked the beginning of Lawanson's long-standing commitment to church planting and evangelistic expansion.",
    ],
  },
  {
    year: "1972",
    title: "Acquisition of Permanent Church Property",
    summary:
      "The church purchased a parcel of land for ₦2,000, paving the way for the establishment of a permanent place of worship.",
    side: "left",
    detailParagraphs: [
      "The church purchased a parcel of land for ₦2,000, paving the way for the establishment of a permanent place of worship. This strategic investment demonstrated the congregation's vision for long-term growth and stability.",
    ],
  },
  {
    year: "1974",
    title: "Building Project and Ministerial Training",
    summary:
      "The year 1974 stands as one of the most significant milestones in the congregation's history.",
    side: "right",
    detailParagraphs: [
      "The year 1974 stands as one of the most significant milestones in the congregation's history:",
      "o Construction commenced on the church-owned property acquired in 1972. The completed facility later became the congregation's permanent meeting place at No. 11 Odubiyi Street, Lawanson, Ikate.",
      "o In collaboration with the Sunset Church of Christ, USA, the church established the Lagos State School of Preaching, the first preaching school in Lagos. The institution trained several notable gospel preachers, including Bro. Jackson Oliseh and Bro. George Ekpot, before its closure in the late 1970s.",
    ],
  },
  {
    year: "1997",
    title: "End of a Historic Ministry",
    summary:
      "After serving faithfully for 37 years, founding preacher Bro. Etim Asuquo retired from active ministry.",
    side: "left",
    detailParagraphs: [
      "After serving faithfully for 37 years, founding preacher Bro. Etim Asuquo retired from active ministry. His long and impactful service laid a strong spiritual foundation for the congregation.",
    ],
  },
  {
    year: "1998–2000",
    title: "Expansion Through Congregational Planting",
    summary:
      "Between 1998 and 2000, the church strengthened its evangelistic legacy.",
    side: "right",
    detailParagraphs: [
      "Between 1998 and 2000, the church strengthened its evangelistic legacy by sponsoring the establishment of:",
      "o Church of Christ, Aguda",
      "o Church of Christ, Ijesha",
      "o Church of Christ, Papa Ajao (3A Oremeji Street, Mushin)",
      "The congregation also contributed to church planting efforts outside Lagos, including congregations in Oshogbo, Osun State, and Lokoja, Kogi State, while supporting numerous congregations across Nigeria.",
    ],
  },
  {
    year: "2003",
    title: "New Leadership Era",
    summary:
      "In September 2003, Bro. Obakemi Moses Oladapo assumed leadership as the preacher of the congregation.",
    side: "left",
    detailParagraphs: [
      "In September 2003, Bro. Obakemi Moses Oladapo assumed leadership as the preacher of the congregation, ushering in a new phase of ministry and congregational development.",
    ],
  },
  {
    year: "2005",
    title: "Beginning of Church Leadership Reforms",
    summary:
      "The congregation initiated a comprehensive series of teachings on biblical church leadership and scriptural organization.",
    side: "right",
    detailParagraphs: [
      "The congregation initiated a comprehensive series of teachings on biblical church leadership and scriptural organization. These teachings laid the foundation for the formal establishment of an eldership and deaconship structure within the congregation.",
    ],
  },
  {
    year: "2007",
    title: "First Ordination of Elders and Deacons",
    summary:
      "On 1st July 2007, the church reached a historic milestone by ordaining its first set of elders and deacons.",
    side: "left",
    detailParagraphs: [
      "On 1st July 2007, the church reached a historic milestone by ordaining its first set of elders and deacons.",
      "Elders: 1. Bro. Michael Adebisi Atobatele | 2. Bro. Aniefiok Thomas Ekereke | 3. Bro. Aniekan Etim Edet",
      "Deacons: 1. Bro. David Obasi | 2. Bro. Wilson Udoh | 3. Bro. Benjamin Uyoh | 4. Bro. Friday Edim",
      "This event marked the full scriptural organization of the congregation's leadership structure.",
    ],
  },
  {
    year: "2010",
    title: "Strengthening the Diaconate",
    summary:
      "To support the growing responsibilities of the congregation, two additional deacons were ordained.",
    side: "right",
    detailParagraphs: [
      "To support the growing responsibilities of the congregation, two additional deacons were ordained: 1. Bro. Hyacinth Ohaeri, 2. Bro. Wilson Nta. Their appointment further strengthened the church's administrative and spiritual leadership.",
    ],
  },
  {
    year: "2014",
    title: "Leadership Expansion and Ministry Development",
    summary:
      "Following leadership transitions caused by the stepping down of one elder and the relocation of another, the church ordained additional leaders to reinforce its organizational structure.",
    side: "left",
    detailParagraphs: [
      "Following leadership transitions caused by the stepping down of one elder and the relocation of another, the church ordained additional leaders to reinforce its organizational structure.",
      "Elders: 1. Bro. Samuel E. Ekanem | 2. Bro. Friday Okon Edim",
      "Deacons: 1. Bro. Moses Willie | 2. Bro. Nduka Moses",
      "This period also witnessed the strengthening of the ministry-based administrative framework that continues to guide the church's operations.",
    ],
  },
  {
    year: "2016",
    title: "Ministerial Transition",
    summary:
      "Following the resignation of Bro. Obakemi Moses Oladapo in June 2016, Bro. Friday Okon Edim assumed leadership of the congregation on 1st May 2016.",
    side: "right",
    detailParagraphs: [
      "Following the resignation of Bro. Obakemi Moses Oladapo in June 2016, Bro. Friday Okon Edim assumed leadership of the congregation on 1st May 2016. His tenure focused on strengthening ministries, congregational involvement, and strategic planning for future growth.",
    ],
  },
  {
    year: "2017",
    title: "Acquisition of Strategic Development Property",
    summary:
      "One of the most remarkable achievements during this period, through God's help on the congregation and the significant effort by Bro. Friday Okon Edim.",
    side: "left",
    detailParagraphs: [
      "One of the most remarkable achievements during this period, through God's help on the congregation and the significant effort by Bro. Friday Okon Edim was the acquisition of a new parcel of land at No. 9 Odubiyi Street, Lawanson, Ikate. The project reflected the unity, faith, and commitment of the brethren toward the future expansion of the congregation and remains a significant landmark in the church's history.",
    ],
  },
  {
    year: "2018",
    title: "Leadership Handover",
    summary:
      "In January 2018, Bro. Friday Okon Edim formally handed over leadership of the congregation to Bro. Ogbu Joshua Otola.",
    side: "right",
    detailParagraphs: [
      "In January 2018, Bro. Friday Okon Edim formally handed over leadership of the congregation to Bro. Ogbu Joshua Otola, marking another important transition in the history of the Church of Christ, Lawanson. The transition signified continuity of vision, leadership, and commitment to the spiritual growth of the congregation. Bro. Ogbu Joshua Otola continues to lead the congregation till date.",
    ],
  },
];

export default function HistoryClient() {
  const [selectedEntry, setSelectedEntry] = useState<TimelineEntry | null>(null);
  const [fullHistoryOpen, setFullHistoryOpen] = useState(false);
  const [memberStatus, setMemberStatus] = useState("");
  const [congregationName, setCongregationName] = useState("");
  const [requesterName, setRequesterName] = useState("");
  const [requesterEmail, setRequesterEmail] = useState("");
  const [requesterPhone, setRequesterPhone] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");
  const [requestStatus, setRequestStatus] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedEntry(null);
        setFullHistoryOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleFullHistorySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isMember = memberStatus === "yes";
    const subject = encodeURIComponent(
      "Full Church History Request - Church of Christ, Lawanson"
    );
    const bodyLines = [
      "Hello Church of Christ, Lawanson,",
      "",
      "I would like to request the full church history.",
      "",
      `Name: ${requesterName.trim()}`,
      `Email: ${requesterEmail.trim()}`,
      `Phone: ${requesterPhone.trim()}`,
      `Member of a Church of Christ congregation: ${isMember ? "Yes" : "No"}`,
    ];
    if (isMember) {
      bodyLines.push(`Congregation: ${congregationName.trim()}`);
    }
    const href = `mailto:josiahchikwendu@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    setMailtoHref(href);
    setRequestStatus(
      "Your email draft is ready. If your email app did not open automatically, select Open Email Draft."
    );
    window.location.href = href;
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <img
          src="/assets/Images/hero-history.jpg"
          alt="Heritage Bible and wooden pews in historic sanctuary light"
          className="page-hero-image"
        />
        <div className="page-hero-content">
          <h1>Our History</h1>
          <p className="page-tagline">
            For over five decades, Church of Christ, Lawanson has been a beacon
            of light, growing from a small gathering to a vibrant community of
            believers dedicated to the Gospel.
          </p>
        </div>
      </section>

      {/* Mission Vision Summary */}
      <section className="section">
        <div className="container">
          <div className="mission-vison-summary">
            <div className="left-content">
              <div className="mission-content">
                <h2>Built on a Solid Foundation</h2>
                <p>
                  Our mission is simple: to restore the New Testament church in
                  its purity, simplicity, and doctrine. We envision a community
                  where every soul finds grace, every heart finds a home, and
                  every life is transformed by the Word of God.
                </p>
              </div>
              <div className="vision-content">
                <div>
                  <h4>Our Vision</h4>
                  <p>
                    To be a Christ-centered family impacting Lawanson and
                    beyond.
                  </p>
                </div>
              </div>
            </div>
            <div className="right-content">
              <div className="images-right">
                <div className="image-holder">
                  <img
                    src="/assets/Images/cross.png"
                    alt="Image 1"
                    className="image-1"
                  />
                  <div className="empty-space" />
                </div>
                <div className="image-holder">
                  <div className="empty-space" />
                  <img
                    src="/assets/Images/sola-scriptura.png"
                    alt="Image 2"
                    className="image-2"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="section">
        <div className="container">
          <div className="history-timeline">
            <div className="timeline-header">
              <h2 className="timeline-header-title">Timeline</h2>
              <p className="timeline-header-subtitle">
                Following God&apos;s lead through the years
              </p>
            </div>
            <div className="timeline-content" id="timelineContent">
              <div className="timeline-line" />

              {TIMELINE_ENTRIES.map((entry) => (
                <div className="content-container" key={entry.year}>
                  {entry.side === "right" && <div className="space" />}
                  <div className="container-info">
                    {entry.side === "right" && (
                      <div className="timeline-icon-box">
                        <img
                          src="/assets/svgs/icons/church.svg"
                          alt=""
                          className="timeline-icon"
                        />
                      </div>
                    )}
                    <div className={`timeline-info info-${entry.side}`}>
                      <h3>{entry.year}</h3>
                      <h4>{entry.title}</h4>
                      <p>{entry.summary}</p>
                      <div className={`timeline-btn-${entry.side}`}>
                        <button
                          type="button"
                          className="history-btn"
                          onClick={() => setSelectedEntry(entry)}
                        >
                          Learn More
                          <img
                            src="/assets/svgs/icons/chevron-right.svg"
                            alt=""
                            className="icons"
                          />
                        </button>
                      </div>
                    </div>
                    {entry.side === "left" && (
                      <div className="timeline-icon-box">
                        <img
                          src="/assets/svgs/icons/church.svg"
                          alt=""
                          className="timeline-icon"
                        />
                      </div>
                    )}
                  </div>
                  {entry.side === "left" && <div className="space" />}
                </div>
              ))}
            </div>

            <div className="full-history">
              <button
                type="button"
                className="btn btn-primary full-history-btn"
                id="fullHistoryOpen"
                onClick={() => {
                  setRequestStatus("");
                  setMailtoHref("");
                  setFullHistoryOpen(true);
                }}
              >
                Request Full History
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Detail Modal */}
      {selectedEntry && (
        <div
          className="timeline-overlay open"
          id="timelineOverlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedEntry(null);
          }}
        >
          <div className="overlay-modal" id="overlayModal">
            <div className="year-close">
              <span className="dialogue-tag" id="overlayYear">
                {selectedEntry.year}
              </span>
              <button
                type="button"
                className="close-x"
                id="overlayClose"
                aria-label="Close"
                onClick={() => setSelectedEntry(null)}
              >
                <img
                  src="/assets/svgs/icons/x.svg"
                  alt=""
                  className="close-icon"
                />
              </button>
            </div>
            <h4 id="overlayTitle">{selectedEntry.title}</h4>
            <div id="overlayDetail">
              {selectedEntry.detailParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full History Request Modal */}
      {fullHistoryOpen && (
        <div
          className="timeline-overlay full-history-overlay open"
          id="fullHistoryOverlay"
          aria-hidden="false"
          onClick={(e) => {
            if (e.target === e.currentTarget) setFullHistoryOpen(false);
          }}
        >
          <section
            className="full-history-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fullHistoryTitle"
          >
            <div className="full-history-heading">
              <h2 id="fullHistoryTitle">Request the Full Church History</h2>
              <button
                type="button"
                className="close-x"
                id="fullHistoryClose"
                aria-label="Close full history"
                onClick={() => setFullHistoryOpen(false)}
              >
                <img
                  src="/assets/svgs/icons/x.svg"
                  className="close-icon"
                  alt=""
                />
              </button>
            </div>
            <p className="full-history-intro">
              Complete this form to prepare a request addressed to the church
              office. Review the email draft before sending it.
            </p>
            <form
              className="full-history-form"
              id="fullHistoryRequestForm"
              onSubmit={handleFullHistorySubmit}
            >
              <div className="full-history-form">
                <label className="full-history-field" htmlFor="requesterName">
                  <div className="field-label">
                    Your name <span aria-hidden="true">*</span>
                  </div>
                  <input
                    id="requesterName"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={requesterName}
                    onChange={(e) => setRequesterName(e.target.value)}
                  />
                </label>

                <div className="form-contacts">
                  <label
                    className="full-history-field"
                    htmlFor="requesterEmail"
                  >
                    <div className="field-label">
                      Email address <span aria-hidden="true">*</span>
                    </div>
                    <input
                      id="requesterEmail"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={requesterEmail}
                      onChange={(e) => setRequesterEmail(e.target.value)}
                    />
                  </label>
                  <label
                    className="full-history-field"
                    htmlFor="requesterPhone"
                  >
                    <div className="field-label">
                      Phone number{" "}
                      <span className="optional-label">
                        (Preferably WhatsApp)
                      </span>
                      <span aria-hidden="true">*</span>
                    </div>
                    <input
                      id="requesterPhone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={requesterPhone}
                      onChange={(e) => setRequesterPhone(e.target.value)}
                    />
                  </label>
                </div>

                <label className="full-history-field" htmlFor="memberStatus">
                  <div className="field-label">
                    Are you a member of a Church of Christ congregation?{" "}
                    <span aria-hidden="true">*</span>
                  </div>
                  <select
                    id="memberStatus"
                    name="memberStatus"
                    required
                    value={memberStatus}
                    onChange={(e) => {
                      const val = e.target.value;
                      setMemberStatus(val);
                      if (val !== "yes") setCongregationName("");
                    }}
                  >
                    <option value="">Select an answer</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </label>

                {memberStatus === "yes" && (
                  <label
                    className="full-history-field congregation-field"
                    id="congregationField"
                    htmlFor="congregationName"
                  >
                    <div className="field-label">
                      Congregation name and location{" "}
                      <span className="priority" aria-hidden="true">
                        *
                      </span>
                    </div>
                    <input
                      id="congregationName"
                      name="congregation"
                      type="text"
                      autoComplete="organization"
                      required
                      value={congregationName}
                      onChange={(e) => setCongregationName(e.target.value)}
                    />
                  </label>
                )}
              </div>
              <p className="full-history-email-note">
                Submitting prepares an email for josiahchikwendu@gmail.com. Review
                it in your email app and select Send to complete your request.
              </p>
              <button
                type="submit"
                className="btn btn-primary full-history-submit"
              >
                Prepare Email Request
              </button>
              {mailtoHref && (
                <a
                  className="btn btn-accent full-history-email-link"
                  id="fullHistoryEmailLink"
                  href={mailtoHref}
                >
                  Open Email Draft
                </a>
              )}
              {requestStatus && (
                <p
                  className="full-history-request-status"
                  id="fullHistoryRequestStatus"
                  role="status"
                  aria-live="polite"
                >
                  {requestStatus}
                </p>
              )}
            </form>
          </section>
        </div>
      )}

      {/* Future Story */}
      <section className="section">
        <div className="container">
          <div className="connect">
            <div className="connect-info">
              <h2>Be Part of Our Future Story</h2>
              <p>
                Our history is still being written, and there is a place for you
                in our community. Join us this Sunday as we continue this
                journey together.
              </p>
            </div>
            <div className="connect-btn">
              <Link href="/worship" className="btn btn-light">
                Visit Us on Sunday
              </Link>
              <a
                href="https://wa.me/2348069553181"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Contact the Minister
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
