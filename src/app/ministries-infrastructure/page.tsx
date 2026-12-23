import type { Metadata } from "next";
import "@/styles/ministries-infrastructure.css";

export const metadata: Metadata = {
  title: "Infrastructure Ministry",
  description: "Infrastructure Ministry at Church of Christ, Lawanson — maintaining and developing church facilities for worship and fellowship.",
  keywords: "Infrastructure Ministry Church of Christ Lawanson, church facilities maintenance",
  alternates: { canonical: "/ministries-infrastructure" },
  openGraph: {
    title: "Infrastructure Ministry | Church of Christ, Lawanson",
    description: "Infrastructure Ministry at Church of Christ, Lawanson — maintaining and developing church facilities for worship and fellowship.",
    url: "/ministries-infrastructure",
  },
  twitter: {
    title: "Infrastructure Ministry | Church of Christ, Lawanson",
    description: "Infrastructure Ministry at Church of Christ, Lawanson — maintaining and developing church facilities for worship and fellowship.",
  },
};

export default function Page() {
  return (
    <>
{/* Page Hero */}
    <section className="page-hero">
      <img src="/assets/Images/hero-infrastructure.jpg" className="page-hero-image" />
      <div className="page-hero-content">
        <h1>Infrastructure Ministry</h1>
        <p className="page-tagline">
          Building and sustaining the physical environments where our community
          thrives, worships, and grows together.
        </p>
      </div>
    </section>

    {/* Capital Projects Section */}
    <section className="section">
      <div className="container">
        <div className="financial-reports">
          <div className="ministry-overview">
            <div className="section-title-span">
              <h2>Capital Projects & Restoration</h2>
            </div>
            <div className="description-schedule">
              <p className="section-subtitle-span">
                Witness the transformation of our sacred spaces as we invest in a
              sustainable future for generations to come.
              </p>
            </div>
          </div>

          <div className="summaries-container">
            <div className="summaries-top">
              {/* Church Bus Purchase */}
              <div className="summary-card">
                <img
                  src="/assets/Images/bus.png"
                  alt="Church Bus Purchase"
                  className="summary-card-image project-image"
                />
                <div className="summary-card-content">
                  <h3>Church Bus Purchase</h3>
                  <p>
                    Acquiring a new church bus to enhance our transportation capabilities
                    for evangelism and community outreach.
                  </p>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div className="bus-progress-fill"></div>
                    </div>
                    <p className="progress-text">10% Complete</p>
                  </div>
                </div>
              </div>

              {/* Church Hall Restoration */}
              <div className="summary-card church-hall-card">
                <img
                  src="/assets/Images/local-autonomy.png"
                  alt="Church Hall Restoration"
                  className="summary-card-image project-image"
                />
                <div className="summary-card-content">
                  <h3>Church Building Restoration</h3>
                  <p>
                    Restoring the heart of our church building, improving acoustics,
                    structural integrity, and historic aesthetics. Phase 1 focuses
                    on roof repairs and interior lighting upgrades.
                  </p>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div className="hall-progress-fill"></div>
                    </div>
                    <p className="progress-text">20% Complete</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="summaries-buttom">
              {/* Solar Grid */}
              <div className="summary-card">
                <img
                  src="/assets/Images/solar.png"
                  alt="Solar Grid Installation"
                  className="summary-card-image project-image"
                />
                <div className="summary-card-content">
                  <h3>Solar Grid</h3>
                  <p>
                    Transitioning to 100% renewable energy through a localized
                    church microgrid. Reducing costs and environmental impact.
                  </p>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div className="solar-progress-fill"></div>
                    </div>
                    <p className="progress-text">25% Complete</p>
                  </div>
                </div>
              </div>
              
              {/* Priesthood Funiture Upgade */}
              <div className="summary-card">
                <img
                  src="/assets/Images/furniture.png"
                  alt="Sanctuary Restoration"
                  className="summary-card-image project-image"
                />
                <div className="summary-card-content">
                  <h3>Priesthood Funiture Upgade</h3>
                  <p>
                    Repairs and upgrade of the Priesthood nursery & primary school furnitures
                    has begun. Set to be completed in 3 weeks.
                  </p>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div className="priesthood-progress-fill"></div>
                    </div>
                    <p className="progress-text">60% Complete</p>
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
              Skilled craftsmen and planners dedicated to maintaining God's house with excellence.
            </p>
          </div>

          <div className="ministry-members-cards">
              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">WN</div>
                <div className="ministry-member-info">
                  <h3>Bro. Wilson Nta</h3>
                  <p>Infrastructure Director</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M1</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 1</h3>
                  <p>Project Manager</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M2</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 2</h3>
                  <p>Facilities Co-ordinator</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M3</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 3</h3>
                  <p>Electrical Specialist</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M4</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 4</h3>
                  <p>Maintenance Technician</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M5</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 5</h3>
                  <p>Administrative Support</p>
                </div>
              </div>

              <div className="ministry-member-item">
                <div className="ministry-member-avatar" aria-hidden="true">M6</div>
                <div className="ministry-member-info">
                  <h3>Bro. Member 6</h3>
                  <p>Team Member</p>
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
            <h2>Have a Project Idea?</h2>
            <p>
              We're always looking for innovative ways to improve our facilities.
              Share your ideas with the Infrastructure Team.
            </p>
            <div className="connect-btn">
              <a href="#" className="btn btn-accent">Contact Infrastructure Team</a>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
