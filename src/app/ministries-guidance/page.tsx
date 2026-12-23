import type { Metadata } from "next";
import "@/styles/ministries-guidance.css";

export const metadata: Metadata = {
  title: "Guidance & Counselling Ministry",
  description: "Mandate, objectives, terms of reference, operating guidelines, and members of the Guidance & Counselling Ministry at Church of Christ, Lawanson.",
  keywords: "Guidance and Counselling Ministry Church of Christ Lawanson, pre-marital counselling, family support",
  robots: { index: false, follow: false },
  alternates: { canonical: "/ministries-guidance" },
  openGraph: {
    title: "Guidance & Counselling Ministry | Church of Christ, Lawanson",
    description: "Mandate, objectives, terms of reference, operating guidelines, and members of the Guidance & Counselling Ministry at Church of Christ, Lawanson.",
    url: "/ministries-guidance",
  },
  twitter: {
    title: "Guidance & Counselling Ministry | Church of Christ, Lawanson",
    description: "Mandate, objectives, terms of reference, operating guidelines, and members of the Guidance & Counselling Ministry at Church of Christ, Lawanson.",
  },
};

export default function Page() {
  return (
    <>
{/* Page Hero */}
    <header className="page-hero guidance-page-hero">
      <img
        src="/assets/Images/mentorship.png"
        alt="A church mentor listening and offering guidance"
        className="page-hero-image"
      />
      <div className="page-hero-content">
        <p className="guidance-eyebrow">Church Ministry Framework</p>
        <h1>Guidance &amp; Counselling Ministry</h1>
        <p className="page-tagline">
          Mandate, Objectives and Terms of Reference &mdash; supporting
          individuals, couples, and families through thoughtful, compassionate,
          and biblically grounded guidance.
        </p>
      </div>
    </header>

    <main>
      {/* Mandate & Aim */}
      <section className="section guidance-section">
        <div className="container">
          <div className="guidance-intro">
            <div className="guidance-intro-copy">
              <p className="guidance-kicker">Mandate &amp; Key Responsibilities</p>
              <h2>Strengthening relationships and building Christ-centred homes</h2>
              <p>
                The Guidance &amp; Counselling Ministry exists to support
                individuals, couples and families through thoughtful,
                compassionate and biblically grounded guidance. Its work is
                focused on strengthening relationships, addressing challenges
                early and helping members build healthy, stable and
                Christ-centred homes.
              </p>
              <ul className="guidance-checklist">
                <li>
                  <img src="/assets/svgs/icons/check.svg" alt="" />
                  <span>
                    Provide guidance and counselling to couples and families
                    experiencing marital or domestic challenges.
                  </span>
                </li>
                <li>
                  <img src="/assets/svgs/icons/check.svg" alt="" />
                  <span>
                    Prepare and support individuals who are considering
                    marriage.
                  </span>
                </li>
                <li>
                  <img src="/assets/svgs/icons/check.svg" alt="" />
                  <span>
                    Offer guidance and practical support to newly married
                    couples as they adjust to married life.
                  </span>
                </li>
              </ul>
            </div>
            <figure className="guidance-intro-image">
              <img
                src="/assets/Images/mental-wholeness.png"
                alt="A person taking a quiet moment to reflect"
              />
              <figcaption>
                Thoughtful, compassionate, and biblically grounded support.
              </figcaption>
            </figure>
          </div>

          <div className="guidance-aim-card">
            <div className="guidance-aim-header">
              <p className="guidance-kicker">Aim &amp; Objectives</p>
              <h2>Guidance from pre-marital preparation through family life</h2>
            </div>
            <div className="guidance-aim-body">
              <p>
                The Ministry&rsquo;s aim is to help brethren prepare for
                marriage and nurture fulfilling, enduring relationships within
                marriage. It seeks to equip individuals and couples with the
                understanding, values and practical skills needed to build
                loving homes and strong families.
              </p>
              <p>
                The Ministry recognises that many marital difficulties are best
                addressed early, through honest communication, sound counsel and
                timely support. It is therefore committed to providing guidance
                from the pre-marital stage through the early years of marriage
                and throughout the life of the family, as needs arise. In doing
                so, the Ministry contributes to the Church&rsquo;s wider vision
                of building strong families and, in turn, a stronger Church for
                present and future generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms of Reference */}
      <section className="section guidance-section guidance-tor-section">
        <div className="container">
          <div className="guidance-section-heading">
            <p className="guidance-kicker">Terms of Reference</p>
            <h2>Areas of Guidance &amp; Support</h2>
            <p>
              Structured pastoral and practical counsel tailored to every stage
              of personal, marital, and family life.
            </p>
          </div>

          <div className="guidance-tor-grid">
            {/* 4.1 */}
            <article className="guidance-tor-card">
              <div className="guidance-tor-card-header">
                <span className="guidance-tor-badge">4.1</span>
                <img src="/assets/svgs/icons/love.svg" alt="" />
              </div>
              <h3>Pre-Marital Guidance and Support</h3>
              <ul className="guidance-bullet-list">
                <li>
                  Provide counsel to members who are preparing for marriage,
                  helping them consider the responsibilities, expectations and
                  commitments involved.
                </li>
                <li>
                  Identify and sensitively support members who desire to marry
                  but may need guidance or assistance in taking appropriate
                  steps towards marriage.
                </li>
                <li>
                  Offer appropriate guidance to members who are considering
                  potential partners outside the faith, helping them reflect
                  carefully on their values, beliefs and long-term expectations.
                </li>
              </ul>
            </article>

            {/* 4.2 */}
            <article className="guidance-tor-card">
              <div className="guidance-tor-card-header">
                <span className="guidance-tor-badge">4.2</span>
                <img src="/assets/svgs/icons/holy-bible.svg" alt="" />
              </div>
              <h3>General Counselling and Advisory Support</h3>
              <p className="guidance-tor-lead">
                Provide guidance, where appropriate and within the
                Ministry&rsquo;s competence, on personal, family and practical
                matters, including:
              </p>
              <ul className="guidance-bullet-list">
                <li>Employment, career decisions and work-related challenges.</li>
                <li>Trade, vocation and entrepreneurship.</li>
                <li>Educational goals and further studies.</li>
                <li>Family planning and responsible parenting.</li>
                <li>
                  Antenatal and postnatal support, including appropriate
                  referrals to qualified healthcare professionals.
                </li>
                <li>
                  Fertility-related concerns, handled with sensitivity and
                  referrals to qualified medical professionals where necessary.
                </li>
              </ul>
            </article>

            {/* 4.3 */}
            <article className="guidance-tor-card">
              <div className="guidance-tor-card-header">
                <span className="guidance-tor-badge">4.3</span>
                <img src="/assets/svgs/icons/users.svg" alt="" />
              </div>
              <h3>Support for Newly Married Couples</h3>
              <ul className="guidance-bullet-list">
                <li>
                  Discuss the foundations of a healthy and successful marriage,
                  including love, respect, trust, commitment and communication.
                </li>
                <li>
                  Help couples identify and address challenges that may arise
                  during the transition into married life.
                </li>
                <li>
                  Encourage healthy relationships between spouses and with
                  extended family members.
                </li>
                <li>
                  Provide guidance on parenting, child care and the
                  responsibilities of raising children.
                </li>
              </ul>
            </article>

            {/* 4.4 */}
            <article className="guidance-tor-card">
              <div className="guidance-tor-card-header">
                <span className="guidance-tor-badge">4.4</span>
                <img src="/assets/svgs/icons/handshake.svg" alt="" />
              </div>
              <h3>Conflict Resolution and Relationship Support</h3>
              <p className="guidance-tor-lead">
                Help members address disagreements constructively, restore
                understanding and pursue peaceful, respectful relationships.
                This may include:
              </p>
              <ul className="guidance-bullet-list">
                <li>Domestic disagreements and conflicts within the family.</li>
                <li>
                  Disputes involving church members, neighbours, employers,
                  in-laws, landlords and other external relationships.
                </li>
                <li>Misunderstandings and conflicts among brethren.</li>
              </ul>
            </article>
          </div>

          <aside className="guidance-care-note">
            <h2>Specialist Referrals &amp; Safeguarding</h2>
            <p>
              Where a matter falls outside the Ministry&rsquo;s competence,
              involves risk of harm, or requires specialist intervention, the
              Ministry will encourage and facilitate referral to an appropriately
              qualified professional or relevant support service.
            </p>
          </aside>
        </div>
      </section>

      {/* Administration and Operating Guidelines */}
      <section className="section guidance-section">
        <div className="container">
          <div className="guidance-guidelines-panel">
            <div className="guidance-section-heading">
              <p className="guidance-kicker">Administration &amp; Governance</p>
              <h2>Ministry Administration and Operating Guidelines</h2>
              <p>
                Clear standards of discretion, availability, accountability, and
                care that guide how the Ministry serves the congregation.
              </p>
            </div>

            <ol className="guidance-guidelines-grid">
              <li className="guidance-guideline-item">
                <span className="guidance-guideline-num">01</span>
                <div>
                  <h3>Confidentiality</h3>
                  <p>
                    Information shared during counselling must be treated with
                    the utmost discretion and kept confidential, except where
                    disclosure is required to address a serious risk of harm,
                    comply with the law or fulfil an applicable safeguarding
                    responsibility.
                  </p>
                </div>
              </li>
              <li className="guidance-guideline-item">
                <span className="guidance-guideline-num">02</span>
                <div>
                  <h3>Counselling Appointments</h3>
                  <p>
                    The Ministry shall establish suitable days and times during
                    the week for members to meet with counsellors.
                  </p>
                </div>
              </li>
              <li className="guidance-guideline-item">
                <span className="guidance-guideline-num">03</span>
                <div>
                  <h3>General Meetings</h3>
                  <p>
                    The Ministry shall agree on a regular schedule for meetings
                    to review its work, discuss general matters and coordinate
                    support.
                  </p>
                </div>
              </li>
              <li className="guidance-guideline-item">
                <span className="guidance-guideline-num">04</span>
                <div>
                  <h3>Allocation of Cases</h3>
                  <p>
                    Matters brought to the Ministry may be assigned to
                    appropriate members or sub-teams, taking account of the
                    nature of the issue, the counsellors&rsquo; competence and
                    any potential conflict of interest.
                  </p>
                </div>
              </li>
              <li className="guidance-guideline-item">
                <span className="guidance-guideline-num">05</span>
                <div>
                  <h3>Follow-up</h3>
                  <p>
                    With the member&rsquo;s knowledge and consent, counsellors
                    may make follow-up telephone calls or other appropriate
                    contact to offer encouragement and assess whether further
                    support is needed.
                  </p>
                </div>
              </li>
              <li className="guidance-guideline-item">
                <span className="guidance-guideline-num">06</span>
                <div>
                  <h3>Member Engagement</h3>
                  <p>
                    Members are encouraged to approach the Ministry whenever
                    they need guidance, rather than allowing concerns to remain
                    unresolved.
                  </p>
                </div>
              </li>
              <li className="guidance-guideline-item guidance-guideline-item--wide">
                <span className="guidance-guideline-num">07</span>
                <div>
                  <h3>Professional Boundaries and Referrals</h3>
                  <p>
                    Counsellors should work within their knowledge and
                    abilities, avoid making promises they cannot fulfil, and
                    refer members to qualified professionals when specialist
                    assistance is needed.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Guiding Commitment */}
      <section className="section guidance-section">
        <div className="container">
          <div className="guidance-commitment">
            <p className="guidance-kicker">Guiding Commitment</p>
            <h2>Serving every member with compassion, wisdom, and respect</h2>
            <p>
              The Guidance &amp; Counselling Ministry is committed to serving
              every member with compassion, wisdom, impartiality and respect.
              Its purpose is not to judge or condemn, but to listen, guide,
              encourage reconciliation where appropriate, and help individuals
              and families take constructive steps towards healthier
              relationships and stronger homes.
            </p>
          </div>
        </div>
      </section>

      {/* Ministry Members */}
      <section className="section guidance-section">
        <div className="container">
          <div className="ministry-members">
            <div className="ministry-members-header">
              <h2 className="section-title">Ministry Members</h2>
              <p className="section-subtitle">
                Dedicated brethren serving together to provide compassionate,
                confidential, and biblically grounded counsel.
              </p>
            </div>

            <div className="guidance-members-grid">
              <div className="guidance-member-card">
                <div className="guidance-member-avatar" aria-hidden="true">FE</div>
                <div className="guidance-member-info">
                  <h3>Bro. Friday Edim</h3>
                  <p>Ministry Member</p>
                </div>
              </div>

              <div className="guidance-member-card">
                <div className="guidance-member-avatar" aria-hidden="true">UE</div>
                <div className="guidance-member-info">
                  <h3>Bro. Udo&rsquo;bong Eka</h3>
                  <p>Ministry Member</p>
                </div>
              </div>

              <div className="guidance-member-card">
                <div className="guidance-member-avatar" aria-hidden="true">IS</div>
                <div className="guidance-member-info">
                  <h3>Bro. Idong Stephen</h3>
                  <p>Ministry Member</p>
                </div>
              </div>

              <div className="guidance-member-card">
                <div className="guidance-member-avatar" aria-hidden="true">BA</div>
                <div className="guidance-member-info">
                  <h3>Bro. Bernard Akpasubi</h3>
                  <p>Ministry Member</p>
                </div>
              </div>

              <div className="guidance-member-card">
                <div className="guidance-member-avatar" aria-hidden="true">HI</div>
                <div className="guidance-member-info">
                  <h3>Sis. Helen Igbeyi</h3>
                  <p>Ministry Member</p>
                </div>
              </div>

              <div className="guidance-member-card">
                <div className="guidance-member-avatar" aria-hidden="true">GE</div>
                <div className="guidance-member-info">
                  <h3>Sis. Grace Edim</h3>
                  <p>Ministry Member</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reach Out CTA */}
      <section className="section guidance-section guidance-contact-section">
        <div className="container">
          <div className="guidance-contact">
            <div>
              <p className="guidance-kicker">Reach Out</p>
              <h2>Need guidance or someone to talk to?</h2>
              <p>
                Members are encouraged to approach the Ministry whenever they
                need guidance rather than allowing concerns to remain
                unresolved. Reach out through the church office to arrange a
                confidential conversation.
              </p>
            </div>
            <div className="guidance-contact-actions">
              <a href="/contact" className="btn btn-accent"
                >Contact Counsellors</a
              >
              <a href="/about-minister" className="btn btn-light"
                >Meet our minister</a
              >
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
