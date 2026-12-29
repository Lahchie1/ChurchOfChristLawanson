import type { Metadata } from "next";
import "@/styles/ministries-secretariat.css";

export const metadata: Metadata = {
  title: "Secretariat Ministry",
  description: "Secretariat Ministry at Church of Christ, Lawanson — supporting church governance, records, and administration.",
  keywords: "Secretariat Ministry Church of Christ Lawanson, church administration, church records",
  alternates: { canonical: "/ministries-secretariat" },
  openGraph: {
    title: "Secretariat Ministry | Church of Christ, Lawanson",
    description: "Secretariat Ministry at Church of Christ, Lawanson — supporting church governance, records, and administration.",
    url: "/ministries-secretariat",
  },
  twitter: {
    title: "Secretariat Ministry | Church of Christ, Lawanson",
    description: "Secretariat Ministry at Church of Christ, Lawanson — supporting church governance, records, and administration.",
  },
};

export default function Page() {
  return (
    <>
{/* Page Hero */}
  <section className="page-hero">
    <img src="/assets/Images/hero-secretariat.jpg" className="page-hero-image" />
    <div className="page-hero-content">
      <h1>Secretariat & Administration</h1>
      <p className="page-tagline">
        Ensuring the spiritual growth of Lawanson is supported by world-class
        governance, meticulous records, and faithful stewardship of our
        physical home.
      </p>
    </div>
  </section>

  {/* Main Functions */}
  <section className="section">
    <div className="container">
      <div className="summaries-grid">
        {/* Governance & Compliance */}
        <div className="summary-left">
          <div className="summary-card-content">
            <div className="top-info">
              <h3>Governance & Compliance</h3>
              <p>
                Maintaining institutional integrity through standardized
                protocols and ethical oversight.
              </p>
            </div>

            <div className="buttom-info">
              <div className="buttom-info-contents">
                <img src="/assets/svgs/icons/check.svg" className="buttom-icon" />
                <div className="buttom-content-info">
                  <h4>Policy Management</h4>
                  <p>
                    Regular review of ministry bylaws and operational
                    guidelines.
                  </p>
                </div>
              </div>
              <div className="buttom-info-contents">
                <img src="/assets/svgs/icons/file.svg" className="buttom-icon" />
                <div className="buttom-content-info">
                  <h4>Legal Oversight</h4>
                  <p>
                    Coordinating with trustees and legal counsel for
                    compliance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Asset Care */}
        <div className="secretariat-summary-right">
          <div className="summary-card-content">
            <div className="asset-info">
              <h3>Asset Care</h3>
              <p>
                Stewardship of the Digital Sanctuary and the physical grounds
                of Lawanson.
              </p>

              <ul>
                <li>
                  <img src="/assets/svgs/icons/check.svg" className="asset-icon" />
                  <h5>Facility Maintenance Schedule</h5>
                </li>
                <li>
                  <img src="/assets/svgs/icons/check.svg" className="asset-icon" />
                  <h5>Digital Infrastructure Security</h5>
                </li>
                <li>
                  <img src="/assets/svgs/icons/check.svg" className="asset-icon" />
                  <h5>Equipment Procurement & Lifecycle</h5>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Records Management */}
        <div className="secretariat-summary-card">
          <img src="/assets/Images/records.png" className="records-image" />
          <div className="summary-card-content">
            <div className="records-header">
              <img src="/assets/svgs/icons/box.svg" className="large-icon" />
              <h3>Records Management</h3>
            </div>

            <div className="records-info">
              <p>
                Digitizing the legacy of the congregation. We manage
                historical archives, membership registries, and sacrificial
                records with total confidentiality.
              </p>
            </div>
          </div>
        </div>

        {/* Operational Focus Timeline */}
        <div className="secretariat-summary-card operations">
          <img src="/assets/Images/operations.png" className="operations-image" />
          <div className="summary-card-content">
            <div className="operations-header">
              <img src="/assets/svgs/icons/operations.svg" className="large-icon" />
              <h3 className="operations-title">Operational Focus Timeline</h3>
            </div>

            <div className="operations-info-details">
              {/* Item 1 */}
              <div className="operations-info">
                <div className="icon-house">
                  <img src="/assets/svgs/icons/check.svg" className="operations-info-icon" />
                </div>
                <div className="operations-info-content">
                  <h4>Daily Operations</h4>
                  <p>
                    Registry management and response to member inquiries via
                    the digital portal.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="operations-info">
                <div className="icon-house">
                  <img src="/assets/svgs/icons/check.svg" className="operations-info-icon" />
                </div>
                <div className="operations-info-content">
                  <h4>Weekly Audit</h4>
                  <p>
                    Review of facility status and upcoming ministry event
                    requirements.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="operations-info">
                <div className="icon-house">
                  <img src="/assets/svgs/icons/check.svg" className="operations-info-icon" />
                </div>
                <div className="operations-info-content">
                  <h4>Quarterly Governance</h4>
                  <p>
                    Executive briefings on compliance, financial stewardship,
                    and asset health.
                  </p>
                </div>
              </div>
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
            Dedicated brethren serving with grace to ensure orderlines and closer union with God.
          </p>
        </div>

        <div className="ministry-members-cards">
          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">EA</div>
            <div className="ministry-member-info">
              <h3>Bro. Ema Akpan</h3>
              <p>Secretary</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">IE</div>
            <div className="ministry-member-info">
              <h3>Bro. Idongesit Essien</h3>
              <p>Assistant Secretary</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">EI</div>
            <div className="ministry-member-info">
              <h3>Bro. Emmanuel Ibok</h3>
              <p>Member</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">AU</div>
            <div className="ministry-member-info">
              <h3>Bro. Akan Udoh</h3>
              <p>Member</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">AU</div>
            <div className="ministry-member-info">
              <h3>Bro. Sunday Ekpenyong</h3>
              <p>Member</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">AU</div>
            <div className="ministry-member-info">
              <h3>Bro. Innocent Bassey</h3>
              <p>Member</p>
            </div>
          </div>

          <div className="ministry-member-item">
            <div className="ministry-member-avatar" aria-hidden="true">AU</div>
            <div className="ministry-member-info">
              <h3>Bro. Ubong Sunday</h3>
              <p>Member</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Volunteer CTA */}
  <section className="section">
    <div className="container">
      <div className="support">
        <div>
          <h3 className="support-title">Support the Ministry</h3>
          <p className="support-description">
            Do you have skills in administration, law, or facilities
            management? Join the team that keeps the Sanctuary flowing.
          </p>
        </div>
        <a
          href="https://wa.me/2348064544306?text=Hello%20Secretariat%20Team%2C%20I%20saw%20the%20call%20for%20skills%20in%20administration%2C%20law%2C%20or%20facilities%20management%20and%20would%20love%20to%20join%20the%20team%20that%20keeps%20the%20Sanctuary%20flowing."
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline apply-btn"
        >
          Join Secretariat
          <img src="/assets/svgs/icons/whatsapp.svg" alt="" className="cta-icon" style={{ width: "18px", height: "18px" }} />
        </a>
      </div>
    </div>
  </section>

  {/* Connect CTA */}
  <section className="section">
    <div className="container">
      <div className="connect">
        <div className="connect-info">
          <h2>Excellence in Administration</h2>
          <p>
            The Secretariat of the Church of Christ, Lawanson exists to serve
            with efficiency, transparency, and grace. Every document filed,
            every activities scheduled, every inquiry answered. We do it all
            as unto the Lord.
          </p>
          <div className="connect-btn">
            <a
              href="https://wa.me/2348064544306"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              Contact Secretariat
              <img src="/assets/svgs/icons/whatsapp.svg" alt="" className="cta-icon" style={{ width: "18px", height: "18px", filter: "brightness(0) invert(1)" }} />
            </a>
            <a href="/resources" className="btn btn-primary">
              Access Resources
              <img src="/assets/svgs/icons/chevron-right.svg" alt="" className="cta-icon" style={{ width: "16px", height: "16px" }} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
    </>
  );
}
