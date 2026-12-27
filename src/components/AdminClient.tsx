"use client";

import React, { useEffect, useState } from "react";

type SectionTab = "thought" | "classes" | "events" | "schedules" | "notes";

interface BulletinData {
  lastUpdatedBulletin: string;
  quarterTheme: string;
  thoughtForTheWeek: {
    quote: string;
    cite: string;
  };
  upcomingEvents: Array<{
    month: string;
    day: string;
    title: string;
    location: string;
    image: string;
    alt: string;
  }>;
  sermonSchedule: Array<{
    date: string;
    title: string;
    speaker: string;
    scripture: string;
  }>;
  teachingSchedule: Array<{
    date: string;
    program: string;
    teacher: string;
    time: string;
  }>;
  importantNotes: Array<{
    title: string;
    body: string;
  }>;
  weeklyClasses?: {
    sistersClass?: {
      date: string;
      time: string;
      programme?: string;
      moderator: string;
      leader: string;
      openingPrayer: string;
      closingPrayer: string;
    };
    wednesdayClass?: {
      date: string;
      time: string;
      programme?: string;
      songLeader: string;
      leader: string;
      topic: string;
      ushers: string;
    };
    youthClass?: {
      date: string;
      time: string;
      programme: string;
      moderator: string;
      songLeader: string;
      usher: string;
    };
  };
  sweepingGroups?: {
    activeGroups: number[];
    allActive: boolean;
    note: string;
  };
}

export default function AdminClient() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [data, setData] = useState<BulletinData | null>(null);
  const [activeTab, setActiveTab] = useState<SectionTab>("thought");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const loadBulletinData = async () => {
    setCheckingAuth(true);
    try {
      const res = await fetch("/api/admin/bulletin", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setAuthenticated(true);
        setData(json.data);
      } else {
        setAuthenticated(false);
      }
    } catch {
      setAuthenticated(false);
    } finally {
      setCheckingAuth(false);
    }
  };

  useEffect(() => {
    loadBulletinData();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const json = await res.json();
    if (!res.ok) {
      setLoginError(json.error || "Login failed.");
      return;
    }
    setPassword("");
    await loadBulletinData();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setData(null);
  };

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/admin/bulletin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: json.error || "Failed to save changes." });
      } else {
        setStatus({
          type: "success",
          text: json.message || "Changes saved successfully.",
        });
      }
    } catch {
      setStatus({ type: "error", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  if (checkingAuth) {
    return (
      <section className="admin-shell">
        <div className="admin-login-card">
          <h1>Admin CMS</h1>
          <p>Checking admin session...</p>
        </div>
      </section>
    );
  }

  if (!authenticated || !data) {
    return (
      <section className="admin-shell">
        <div className="admin-login-card">
          <h1>Church Admin CMS</h1>
          <p>
            Sign in with the administrator password to update website sections,
            weekly schedules, and announcements.
          </p>
          {loginError && <div className="admin-status error">{loginError}</div>}
          <form onSubmit={handleLogin}>
            <div className="admin-field">
              <label htmlFor="adminPassword">Admin Password</label>
              <input
                id="adminPassword"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
              />
            </div>
            <button type="submit" className="btn btn-light">
              Sign In
            </button>
          </form>
        </div>
      </section>
    );
  }

  const sisters = data.weeklyClasses?.sistersClass || {
    date: "",
    time: "7:00 PM - 8:00 PM",
    programme: "",
    moderator: "",
    leader: "",
    openingPrayer: "",
    closingPrayer: "",
  };
  const wednesday = data.weeklyClasses?.wednesdayClass || {
    date: "",
    time: "6:30 PM - 8:00 PM",
    programme: "",
    songLeader: "",
    leader: "",
    topic: "",
    ushers: "",
  };
  const youth = data.weeklyClasses?.youthClass || {
    date: "",
    time: "7:00 PM - 8:30 PM",
    programme: "",
    moderator: "",
    songLeader: "",
    usher: "",
  };
  const sweeping = data.sweepingGroups || {
    activeGroups: [1],
    allActive: false,
    note: "Rotating sweeping duties every Saturday at 6:00 AM",
  };

  return (
    <section className="admin-shell">
      <div className="admin-container">
        <div className="admin-header">
          <div>
            <h1>Church Admin Content Manager</h1>
            <p>
              Last synced bulletin: <strong>{data.lastUpdatedBulletin}</strong>
            </p>
          </div>
          <div className="admin-header-actions">
            <button
              type="button"
              className="btn btn-light"
              style={{ width: "auto", padding: "0.75rem 1.5rem" }}
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? "Publishing..." : "Save & Publish"}
            </button>
            <button
              type="button"
              className="admin-btn-secondary"
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </div>
        </div>

        {status && (
          <div className={`admin-status ${status.type}`}>{status.text}</div>
        )}

        <div className="admin-tabs">
          <button
            type="button"
            className={`admin-tab${activeTab === "thought" ? " active" : ""}`}
            onClick={() => setActiveTab("thought")}
          >
            Theme &amp; Thought
          </button>
          <button
            type="button"
            className={`admin-tab${activeTab === "classes" ? " active" : ""}`}
            onClick={() => setActiveTab("classes")}
          >
            Weekly Classes
          </button>
          <button
            type="button"
            className={`admin-tab${activeTab === "events" ? " active" : ""}`}
            onClick={() => setActiveTab("events")}
          >
            Events / Matters ({data.upcomingEvents.length})
          </button>
          <button
            type="button"
            className={`admin-tab${activeTab === "schedules" ? " active" : ""}`}
            onClick={() => setActiveTab("schedules")}
          >
            Sermon &amp; Teaching
          </button>
          <button
            type="button"
            className={`admin-tab${activeTab === "notes" ? " active" : ""}`}
            onClick={() => setActiveTab("notes")}
          >
            Important Notes ({data.importantNotes.length})
          </button>
        </div>

        {activeTab === "thought" && (
          <div className="admin-card">
            <h2>Quarter Theme &amp; Thought for the Week</h2>
            <div className="admin-field">
              <label>Quarter Theme</label>
              <input
                type="text"
                value={data.quarterTheme}
                onChange={(e) =>
                  setData({ ...data, quarterTheme: e.target.value })
                }
              />
            </div>
            <div className="admin-field">
              <label>Thought for the Week Quote</label>
              <textarea
                rows={4}
                value={data.thoughtForTheWeek.quote}
                onChange={(e) =>
                  setData({
                    ...data,
                    thoughtForTheWeek: {
                      ...data.thoughtForTheWeek,
                      quote: e.target.value,
                    },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label>Thought Citation</label>
              <input
                type="text"
                value={data.thoughtForTheWeek.cite}
                onChange={(e) =>
                  setData({
                    ...data,
                    thoughtForTheWeek: {
                      ...data.thoughtForTheWeek,
                      cite: e.target.value,
                    },
                  })
                }
              />
            </div>
          </div>
        )}

        {activeTab === "classes" && (
          <>
            <div className="admin-card">
              <h2>This Week &mdash; Tuesday Sisters&apos; Class</h2>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>Date</label>
                  <input
                    value={sisters.date}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          sistersClass: { ...sisters, date: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Time</label>
                  <input
                    value={sisters.time}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          sistersClass: { ...sisters, time: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Special Programme (optional)</label>
                  <input
                    value={sisters.programme || ""}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          sistersClass: { ...sisters, programme: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Moderator</label>
                  <input
                    value={sisters.moderator}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          sistersClass: { ...sisters, moderator: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Leader</label>
                  <input
                    value={sisters.leader}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          sistersClass: { ...sisters, leader: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Opening Prayer</label>
                  <input
                    value={sisters.openingPrayer}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          sistersClass: {
                            ...sisters,
                            openingPrayer: e.target.value,
                          },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Closing Prayer</label>
                  <input
                    value={sisters.closingPrayer}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          sistersClass: {
                            ...sisters,
                            closingPrayer: e.target.value,
                          },
                        },
                      })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="admin-card">
              <h2>This Week &mdash; Wednesday Bible &amp; Song Class</h2>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>Date</label>
                  <input
                    value={wednesday.date}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          wednesdayClass: { ...wednesday, date: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Time</label>
                  <input
                    value={wednesday.time}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          wednesdayClass: { ...wednesday, time: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Topic</label>
                  <input
                    value={wednesday.topic}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          wednesdayClass: { ...wednesday, topic: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Leader</label>
                  <input
                    value={wednesday.leader}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          wednesdayClass: { ...wednesday, leader: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Song Leader</label>
                  <input
                    value={wednesday.songLeader}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          wednesdayClass: {
                            ...wednesday,
                            songLeader: e.target.value,
                          },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Ushers</label>
                  <input
                    value={wednesday.ushers}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          wednesdayClass: { ...wednesday, ushers: e.target.value },
                        },
                      })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="admin-card">
              <h2>This Week &mdash; Sisters Sweeping Groups</h2>
              <div className="admin-field">
                <label>Sweeping Announcement Note</label>
                <input
                  value={sweeping.note}
                  onChange={(e) =>
                    setData({
                      ...data,
                      sweepingGroups: { ...sweeping, note: e.target.value },
                    })
                  }
                />
              </div>
              <div className="admin-field">
                <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <input
                    type="checkbox"
                    style={{ width: "auto" }}
                    checked={sweeping.allActive}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setData({
                        ...data,
                        sweepingGroups: {
                          ...sweeping,
                          allActive: checked,
                          activeGroups: checked
                            ? [1, 2, 3, 4, 5, 6, 7, 8]
                            : [1],
                        },
                      });
                    }}
                  />
                  All Sisters Sweeping (highlight all 8 groups)
                </label>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => {
                  const selected =
                    sweeping.allActive || sweeping.activeGroups.includes(g);
                  return (
                    <button
                      key={g}
                      type="button"
                      className={`admin-tab${selected ? " active" : ""}`}
                      onClick={() => {
                        const next = selected
                          ? sweeping.activeGroups.filter((x) => x !== g)
                          : [...sweeping.activeGroups, g].sort((a, b) => a - b);
                        setData({
                          ...data,
                          sweepingGroups: {
                            ...sweeping,
                            allActive: next.length === 8,
                            activeGroups: next,
                          },
                        });
                      }}
                    >
                      Group {g}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="admin-card">
              <h2>This Week &mdash; Friday Youth Class</h2>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>Date</label>
                  <input
                    value={youth.date}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          youthClass: { ...youth, date: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Time</label>
                  <input
                    value={youth.time}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          youthClass: { ...youth, time: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Programme</label>
                  <input
                    value={youth.programme}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          youthClass: { ...youth, programme: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Moderator</label>
                  <input
                    value={youth.moderator}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          youthClass: { ...youth, moderator: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Song Leader</label>
                  <input
                    value={youth.songLeader}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          youthClass: { ...youth, songLeader: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Usher</label>
                  <input
                    value={youth.usher}
                    onChange={(e) =>
                      setData({
                        ...data,
                        weeklyClasses: {
                          ...data.weeklyClasses,
                          youthClass: { ...youth, usher: e.target.value },
                        },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "events" && (
          <div className="admin-card">
            <div className="admin-item-head">
              <h2>Events / Matters To Remember</h2>
              <button
                type="button"
                className="admin-btn-secondary"
                onClick={() =>
                  setData({
                    ...data,
                    upcomingEvents: [
                      ...data.upcomingEvents,
                      {
                        month: "ITEM",
                        day: String(data.upcomingEvents.length + 1).padStart(
                          2,
                          "0"
                        ),
                        title: "New Matter",
                        location: "",
                        image: "/assets/Images/youth fellowship.png",
                        alt: "Church Event",
                      },
                    ],
                  })
                }
              >
                + Add Item
              </button>
            </div>

            {data.upcomingEvents.map((ev, idx) => (
              <div className="admin-item-box" key={idx}>
                <div className="admin-item-head">
                  <strong>Item #{idx + 1}</strong>
                  <button
                    type="button"
                    className="admin-btn-danger"
                    onClick={() =>
                      setData({
                        ...data,
                        upcomingEvents: data.upcomingEvents.filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
                <div className="admin-grid-2">
                  <div className="admin-field">
                    <label>Badge Month (e.g. JAN or ITEM)</label>
                    <input
                      value={ev.month}
                      onChange={(e) => {
                        const next = [...data.upcomingEvents];
                        next[idx] = { ...ev, month: e.target.value };
                        setData({ ...data, upcomingEvents: next });
                      }}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Badge Day / Number</label>
                    <input
                      value={ev.day}
                      onChange={(e) => {
                        const next = [...data.upcomingEvents];
                        next[idx] = { ...ev, day: e.target.value };
                        setData({ ...data, upcomingEvents: next });
                      }}
                    />
                  </div>
                </div>
                <div className="admin-field">
                  <label>Title</label>
                  <input
                    value={ev.title}
                    onChange={(e) => {
                      const next = [...data.upcomingEvents];
                      next[idx] = { ...ev, title: e.target.value };
                      setData({ ...data, upcomingEvents: next });
                    }}
                  />
                </div>
                <div className="admin-field">
                  <label>Details</label>
                  <textarea
                    rows={2}
                    value={ev.location}
                    onChange={(e) => {
                      const next = [...data.upcomingEvents];
                      next[idx] = { ...ev, location: e.target.value };
                      setData({ ...data, upcomingEvents: next });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "schedules" && (
          <>
            <div className="admin-card">
              <div className="admin-item-head">
                <h2>Upcoming Sermon Schedule</h2>
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() =>
                    setData({
                      ...data,
                      sermonSchedule: [
                        ...data.sermonSchedule,
                        {
                          date: "",
                          title: data.quarterTheme,
                          speaker: "",
                          scripture: "11:10 AM – 11:50 AM",
                        },
                      ],
                    })
                  }
                >
                  + Add Sermon
                </button>
              </div>
              {data.sermonSchedule.map((row, idx) => (
                <div className="admin-item-box" key={idx}>
                  <div className="admin-item-head">
                    <strong>Sermon #{idx + 1}</strong>
                    <button
                      type="button"
                      className="admin-btn-danger"
                      onClick={() =>
                        setData({
                          ...data,
                          sermonSchedule: data.sermonSchedule.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                    >
                      Remove
                    </button>
                  </div>
                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label>Date</label>
                      <input
                        value={row.date}
                        onChange={(e) => {
                          const next = [...data.sermonSchedule];
                          next[idx] = { ...row, date: e.target.value };
                          setData({ ...data, sermonSchedule: next });
                        }}
                      />
                    </div>
                    <div className="admin-field">
                      <label>Speaker</label>
                      <input
                        value={row.speaker}
                        onChange={(e) => {
                          const next = [...data.sermonSchedule];
                          next[idx] = { ...row, speaker: e.target.value };
                          setData({ ...data, sermonSchedule: next });
                        }}
                      />
                    </div>
                    <div className="admin-field">
                      <label>Sermon Title</label>
                      <input
                        value={row.title}
                        onChange={(e) => {
                          const next = [...data.sermonSchedule];
                          next[idx] = { ...row, title: e.target.value };
                          setData({ ...data, sermonSchedule: next });
                        }}
                      />
                    </div>
                    <div className="admin-field">
                      <label>Scripture / Time</label>
                      <input
                        value={row.scripture}
                        onChange={(e) => {
                          const next = [...data.sermonSchedule];
                          next[idx] = { ...row, scripture: e.target.value };
                          setData({ ...data, sermonSchedule: next });
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="admin-card">
              <div className="admin-item-head">
                <h2>Upcoming Teaching Schedule</h2>
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() =>
                    setData({
                      ...data,
                      teachingSchedule: [
                        ...data.teachingSchedule,
                        {
                          date: "",
                          program: "Teaching Program",
                          teacher: "",
                          time: "9:00 AM – 9:45 AM",
                        },
                      ],
                    })
                  }
                >
                  + Add Teaching
                </button>
              </div>
              {data.teachingSchedule.map((row, idx) => (
                <div className="admin-item-box" key={idx}>
                  <div className="admin-item-head">
                    <strong>Teaching #{idx + 1}</strong>
                    <button
                      type="button"
                      className="admin-btn-danger"
                      onClick={() =>
                        setData({
                          ...data,
                          teachingSchedule: data.teachingSchedule.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                    >
                      Remove
                    </button>
                  </div>
                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label>Date</label>
                      <input
                        value={row.date}
                        onChange={(e) => {
                          const next = [...data.teachingSchedule];
                          next[idx] = { ...row, date: e.target.value };
                          setData({ ...data, teachingSchedule: next });
                        }}
                      />
                    </div>
                    <div className="admin-field">
                      <label>Teacher</label>
                      <input
                        value={row.teacher}
                        onChange={(e) => {
                          const next = [...data.teachingSchedule];
                          next[idx] = { ...row, teacher: e.target.value };
                          setData({ ...data, teachingSchedule: next });
                        }}
                      />
                    </div>
                    <div className="admin-field">
                      <label>Program</label>
                      <input
                        value={row.program}
                        onChange={(e) => {
                          const next = [...data.teachingSchedule];
                          next[idx] = { ...row, program: e.target.value };
                          setData({ ...data, teachingSchedule: next });
                        }}
                      />
                    </div>
                    <div className="admin-field">
                      <label>Time</label>
                      <input
                        value={row.time}
                        onChange={(e) => {
                          const next = [...data.teachingSchedule];
                          next[idx] = { ...row, time: e.target.value };
                          setData({ ...data, teachingSchedule: next });
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "notes" && (
          <div className="admin-card">
            <div className="admin-item-head">
              <h2>Important Notes &amp; Reminders</h2>
              <button
                type="button"
                className="admin-btn-secondary"
                onClick={() =>
                  setData({
                    ...data,
                    importantNotes: [
                      ...data.importantNotes,
                      { title: "New Reminder", body: "" },
                    ],
                  })
                }
              >
                + Add Note
              </button>
            </div>
            {data.importantNotes.map((note, idx) => (
              <div className="admin-item-box" key={idx}>
                <div className="admin-item-head">
                  <strong>Note #{idx + 1}</strong>
                  <button
                    type="button"
                    className="admin-btn-danger"
                    onClick={() =>
                      setData({
                        ...data,
                        importantNotes: data.importantNotes.filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
                <div className="admin-field">
                  <label>Title</label>
                  <input
                    value={note.title}
                    onChange={(e) => {
                      const next = [...data.importantNotes];
                      next[idx] = { ...note, title: e.target.value };
                      setData({ ...data, importantNotes: next });
                    }}
                  />
                </div>
                <div className="admin-field">
                  <label>Body</label>
                  <textarea
                    rows={2}
                    value={note.body}
                    onChange={(e) => {
                      const next = [...data.importantNotes];
                      next[idx] = { ...note, body: e.target.value };
                      setData({ ...data, importantNotes: next });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
