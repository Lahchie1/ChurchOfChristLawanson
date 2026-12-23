import type { Metadata } from "next";
import "@/styles/ministries-finance.css";

export const metadata: Metadata = {
  title: "Finance Ministry",
  description: "Finance Ministry at Church of Christ, Lawanson — transparent stewardship and accountability of church resources.",
  keywords: "Finance Ministry Church of Christ Lawanson, church stewardship",
  alternates: { canonical: "/ministries-finance" },
  openGraph: {
    title: "Finance Ministry | Church of Christ, Lawanson",
    description: "Finance Ministry at Church of Christ, Lawanson — transparent stewardship and accountability of church resources.",
    url: "/ministries-finance",
  },
  twitter: {
    title: "Finance Ministry | Church of Christ, Lawanson",
    description: "Finance Ministry at Church of Christ, Lawanson — transparent stewardship and accountability of church resources.",
  },
};

export default function Page() {
  return (
    <>
{/* Page Hero */}
    <section className="page-hero">
      <img src="/assets/Images/hero-finance.png" alt="Wooden church offering box and stewardship ledger in warm light" className="page-hero-image" />
      <div className="page-hero-content">
        <h1>Financial Ministry</h1>
        <p className="page-tagline">
          The Finance Ministry at Church of Christ Lawanson is dedicated to the
          transparent and faithful management of God's resources to advance His
          kingdom.
        </p>
      </div>
    </section>

    {/* Financial Pillars */}
    <section className="section">
      <div className="container">
        <div className="financial-pillars">
          <div className="ministry-overview">
            <div className="section-title-span">
              <h2>Our Financial Pillars</h2>
            </div>
            <div className="description-schedule">
              <p className="section-subtitle-span">
                We operate under a strict framework of biblical stewardship,
                ensuring every widow's mite is used for its intended spiritual
                purpose.
              </p>
            </div>
          </div>

          <div className="summaries-container">
            {/* Accountability */}
            <div className="summaries-top">
              <div className="summary-card">
                <img
                  src="/assets/Images/accountability.png"
                  alt="Secure Vault"
                  className="summary-card-image summary-card-image--small"
                />
                <div className="summary-card-content-left">
                  <div className="summary-header">
                    <img
                      src="/assets/svgs/icons/check.svg"
                      alt="Accountability"
                      className="header-icons"
                    />
                    <h3>Accountability</h3>
                  </div>

                  <p className="description-white">
                    Monthly briefings provided to the church during its business
                    meetings and quarterly reports for the entire congregation.
                  </p>
                </div>
              </div>

              {/* Strategic Expansion */}
              <div
                className="summary-card summary-card--primary summary-card--wide"
              >
                <div className="summary-card-content--flex">
                  <div className="summary-card-text">
                    <h3 className="summary-card-title--white">
                      Strategic Expansion 2024
                    </h3>
                    <p className="summary-card-description--white">
                      Our finance team works with ministry leads to budget for
                      sustainable growth in youth education and community
                      outreach.
                    </p>

                    <ul className="feature-list">
                      <li
                        className="feature-item"
                        
                      >
                        <img
                          src="/assets/svgs/icons/check.svg"
                          className="icons-accent"
                        />
                        <span className="feature-text"
                          >New Sanctuary Maintenance Fund</span
                        >
                      </li>
                      <li
                        className="feature-item"
                        
                      >
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt="Check"
                          className="icons-accent"
                        />
                        <span className="feature-text"
                          >Regional Evangelism Support</span
                        >
                      </li>
                      <li className="feature-item">
                        <img
                          src="/assets/svgs/icons/check.svg"
                          alt="Check"
                          className="icons-accent"
                        />
                        <span className="feature-text"
                          >Community Welfare Reserve</span
                        >
                      </li>
                    </ul>
                  </div>

                  <img
                    src="/assets/Images/expansion.png"
                    alt="Secure Vault"
                    className="summary-card-image summary-card-image--medium"
                  />
                </div>
              </div>
            </div>

            <div className="summaries-buttom">
              {/* Grace-Driven Giving */}
              <div className="summary-card">
                <img
                  src="/assets/Images/giving.png"
                  alt="Secure Vault"
                  className="summary-card-image summary-card-image--small"
                />
                <div className="summary-card-content-left">
                  <div className="summary-header">
                    <img
                      src="/assets/svgs/icons/arrow-trend-up.svg"
                      alt="Grace-Driven Giving"
                      className="header-icons"
                    />
                    <h3>Grace-Driven Giving</h3>
                  </div>
                  <p className="description-white">
                    We believe giving is an act of worship, not a transaction.
                    Every contribution fuels local and global missions.
                  </p>
                </div>
              </div>

              {/* Internal Controls */}
              <div className="summary-card summary-card--wide">
                <div className="summary-card-content--flex">
                  <div className="summary-card-text">
                    <h3>Internal Controls</h3>
                    <p className="description-white">
                      Multiple signatories and independent audit tracks protect
                      every Naira donated. We adhere to international non-profit
                      financial standards.
                    </p>
                    <div className="card-inline-badges">
                      <span className="card-inline-badge">Non-Profit Status</span>
                    </div>
                  </div>
                  <img
                    src="/assets/Images/internal-control.png"
                    alt="Secure Vault"
                    className="summary-card-image summary-card-image--medium"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Financial Reports */}
    <section className="section" id="reports">
      <div className="container">
        <div className="financial-reports">
          <div className="ministry-overview">
            <div className="section-title-span">
              <h2>Financial Reports & Transparency</h2>
            </div>
            <div className="description-schedule">
              <p className="section-subtitle-span">
                Access our detailed annual and quarterly financial statements.
                Openness is our commitment to you.
              </p>
            </div>
          </div>

          <div className="summaries-grid">
            {/* Report 1 */}
            <div className="summary-card summary-card-center summary-card-class1">
              <div className="summary-card-content">
                <h3>2025 Annual Report</h3>
                <p>PDF (4.2 MB) • Final Audit</p>
                <button className="btn btn-primary btn-small btn-full">
                  <span>↓</span> Download
                </button>
              </div>
            </div>

            {/* Report 2 */}
            <div className="summary-card summary-card-center summary-card-class2">
              <div className="summary-card-content">
                <h3>Q1 2026 Summary</h3>
                <p>PDF (1.8 MB) • Unaudited</p>
                <button className="btn btn-primary btn-small btn-full">
                  <span>↓</span> Download
                </button>
              </div>
            </div>

            {/* Report 3 */}
            <div className="summary-card summary-card-center summary-card-class3">
              <div className="summary-card-content">
                <h3>Impact Report 2025</h3>
                <p>PDF (8.5 MB) • Visual Guide</p>
                <button className="btn btn-primary btn-small btn-full">
                  <span>↓</span> Download
                </button>
              </div>
            </div>

            {/* Report 4 */}
            <div className="summary-card summary-card-center summary-card-class4">
              <div className="summary-card-content">
                <h3>Budget 2026</h3>
                <p>PDF (2.1 MB) • Forecast</p>
                <button className="btn btn-primary btn-small btn-full">
                  <span>↓</span> Download
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="ministry-members">
          <div className="ministry-members-header">
            <h2 className="section-title">Meet Our Members</h2>
            <p className="section-subtitle">
              Dedicated stewards managing God's resources with integrity and transparency.
            </p>
          </div>

          <div className="ministry-members-cards">
              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">GA</div>
                <div className="ministry-member-info">
                  <h3>Bro. Grant Amanze</h3>
                  <p>Finance Director</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M1</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 1</h3>
                  <p>Assistant Director</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M2</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 2</h3>
                  <p>Accountant</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M3</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 3</h3>
                  <p>Treasurer</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M4</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 4</h3>
                  <p>Audit Committee</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M5</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 5</h3>
                  <p>Finance Committee</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M6</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 6</h3>
                  <p>Finance Committee</p>
                </div>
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
            <h2>Support the Work</h2>
            <p>
              Your generous contributions enable us to spread the gospel,
              support the needy, and maintain our place of worship. Every gift
              matters.
            </p>
            <div className="connect-btn">
              <a href="/give" className="btn btn-accent">Give Now</a>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
