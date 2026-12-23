import type { Metadata } from "next";
import "@/styles/about-beliefs.css";

export const metadata: Metadata = {
  title: "Our Beliefs",
  description: "Discover the biblical beliefs of Church of Christ, Lawanson: Sola Scriptura, salvation, a cappella singing, weekly Lord's Supper, and local church autonomy.",
  keywords: "Church of Christ beliefs, Sola Scriptura, A cappella worship, Lord's Supper, Restoration plea",
  alternates: { canonical: "/about-beliefs" },
  openGraph: {
    title: "Our Beliefs | Church of Christ, Lawanson",
    description: "Discover the biblical beliefs of Church of Christ, Lawanson: Sola Scriptura, salvation, a cappella singing, weekly Lord's Supper, and local church autonomy.",
    url: "/about-beliefs",
  },
  twitter: {
    title: "Our Beliefs | Church of Christ, Lawanson",
    description: "Discover the biblical beliefs of Church of Christ, Lawanson: Sola Scriptura, salvation, a cappella singing, weekly Lord's Supper, and local church autonomy.",
  },
};

export default function Page() {
  return (
    <>
{/* Page Hero */}
  <section className="page-hero">
    <img src="/assets/Images/sola-scriptura.png" className="page-hero-image" />
    <div className="page-hero-content">
      <h1>What We Believe</h1>
      <p className="page-tagline">At Church of Christ, Lawanson, our faith is built on the foundation of the Apostles, with
        Christ being the Chief cornerstone. We emphasize a return to the simplicity and purity of the first-century
        church.</p>
    </div>
  </section>


  {/* Main Content */}
  <section className="section">
    <div className="container">
      <div className="beliefs-grid">
        <div className="belief-card">
          <img src="/assets/Images/sola-scriptura.png" className="belief-card-image" />
          <div className="belief-card-content">
            <div className="belief-card-content-header">
              <img src="/assets/svgs/icons/holy-bible.svg" className="belief-card-icon" />
              <h3>Our Creed</h3>
            </div>
            <h4>The Bible Alone</h4>
            <p>The Bible is our only authority in all matters of faith and practice. We reject human creeds and
              denominational traditions, holding firmly to the inspired Word of God.</p>
          </div>
        </div>
        <div className="belief-card">
          <img src="/assets/Images/salvation.png" className="belief-card-image" />
          <div className="belief-card-content">
            <div className="belief-card-content-header">
              <img src="/assets/svgs/icons/cross.svg" className="belief-card-icon" />
              <h3>Plan of Salvation</h3>
            </div>
            <h4>Hear, Believe, Repent, Confess &amp; Be Baptised</h4>
            <p>We teach the biblical plan of salvation: Hear the Word, Believe in Jesus Christ, Repent of sins, Confess
              faith in Christ, and be Baptized for the remission of sins.</p>
          </div>
        </div>
        <div className="belief-card">
          <img src="/assets/Images/a-capella.png" className="belief-card-image" />
          <div className="belief-card-content">
            <div className="belief-card-content-header">
              <img src="/assets/svgs/icons/music.svg" className="belief-card-icon" />
              <h3>A Cappella Singing</h3>
            </div>
            <h4>Your Voice Alone</h4>
            <p>Our worship features vocal music only, without instrumental accompaniment, following the New Testament
              pattern of singing praises to God.</p>
          </div>
        </div>
        <div className="belief-card">
          <img src="/assets/Images/lords-supper.png" className="belief-card-image" />
          <div className="belief-card-content">
            <div className="belief-card-content-header">
              <img src="/assets/svgs/icons/communion.svg" className="belief-card-icon" />
              <h3>Lord's Supper</h3>
            </div>
            <h4>Upon the First Day of the week</h4>
            <p>We observe the Lord's Supper every Sunday, commemorating the death and resurrection of our Lord Jesus
              Christ.</p>
          </div>
        </div>
        <div className="belief-card">
          <img src="/assets/Images/worship.png" alt="Church congregation gathered in worship" className="belief-card-image" />
          <div className="belief-card-content">
            <div className="belief-card-content-header">
              <img src="/assets/svgs/icons/church.svg" className="belief-card-icon" />
              <h3>Local Autonomy</h3>
            </div>
            <h4>Self-Governing</h4>
            <p>Each congregation is self-governing under the oversight of its own elders, with no central earthly
              headquarters other than Christ Himself.</p>
          </div>
        </div>
        <div className="belief-card">
          <img src="/assets/Images/restoration.png" className="belief-card-image" />
          <div className="belief-card-content">
            <div className="belief-card-content-header">
              <img src="/assets/svgs/icons/restoration.svg" className="belief-card-icon" />
              <h3>Restoration Plea</h3>
            </div>
            <h4>Original Pattern of Worship</h4>
            <p>We seek to restore the simple Christianity of the New Testament, being Christians only and the church of
              Christ only.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Questions About Our Faith */}
  <section className="section">
    <div className="container">
      <div className="connect">
        <div className="connect-info">
          <h2>Have Questions About Our Faith?</h2>
          <p>We would love to sit down and study the Bible with you. Whether you're curious about a specific topic or
            want to learn more about our community.</p>
        </div>
        <div className="connect-btn">
          <a href="/contact?tab=general#enquiry" className="btn btn-light">Contact Us
            Today</a>
        </div>
      </div>
    </div>
  </section>
    </>
  );
}
