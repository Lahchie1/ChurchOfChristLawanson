import type { Metadata } from "next";
import "@/styles/ministries-all.css";
import { getWatYear } from "@/lib/watTime";

export const metadata: Metadata = {
  title: "Our Ministries",
  description: "Explore all active ministries serving the church and community at Church of Christ, Lawanson.",
  keywords: "Church of Christ Lawanson ministries, church departments, Christian service Surulere",
  alternates: { canonical: "/ministries-all" },
  openGraph: {
    title: "Our Ministries | Church of Christ, Lawanson",
    description: "Explore all active ministries serving the church and community at Church of Christ, Lawanson.",
    url: "/ministries-all",
  },
  twitter: {
    title: "Our Ministries | Church of Christ, Lawanson",
    description: "Explore all active ministries serving the church and community at Church of Christ, Lawanson.",
  },
};

export default function Page() {
  const watYear = getWatYear();
  return (
    <>
{/* Page Hero */}
        <section className="page-hero">
        <img src="/assets/Images/hero-ministries.jpg" alt="Diverse hands gathered in unity over an open Bible" className="page-hero-image" />
        <div className="page-hero-content">
            <h1>Our Ministries</h1>
            <p className="page-tagline">Serving the Lord and One Another</p>
        </div>
        </section>

        {/* Main Content */}
        <section className="section">
            <div className="container">
                <div className="all-ministry">
                    {/* Administrative Ministries */}
                    <div className="ministry-section" id="children">
                        <div className="ministry-header">
                            <h2>Administrative Ministries</h2>
                            <p>Ensuring orderliness while administring record keeping of church.</p>
                        </div>

                        <div className="ministry-body">
                            <div className="summary-card summary-card-class1">
                                <div className="ministry-photo-section"><img src="/assets/Images/secretariat.png" className="ministry-photo" /></div>
                                <div className="summary-card-content ministry-info">
                                    <div className="brief-ministry-info">
                                        <h2>Secetariat Ministry</h2>
                                        <p>Provides orderly and efficient support, record keeping to the daily operations of the congregation.</p>
                                    </div>

                                    <div className="connect-btn">
                                        <a href="/ministries-secretariat" className="btn btn-light">Learn More<img src="/assets/svgs/icons/chevron-right.svg" className="ministry-icons" /></a>
                                    </div>
                                </div>
                            </div>

                            <div className="summary-card summary-card-class2">
                                <div className="ministry-photo-section"><img src="/assets/Images/finance.png" className="ministry-photo" /></div>
                                <div className="summary-card-content ministry-info">
                                    <div className="brief-ministry-info">
                                        <h2>Finance Ministry</h2>
                                        <p>Careful transparent management of the financial resources God has given to the congregation.</p>
                                    </div>

                                    <div className="connect-btn">
                                        <a href="/ministries-finance" className="btn btn-light">Learn More<img src="/assets/svgs/icons/chevron-right.svg" className="ministry-icons" /></a>
                                    </div>
                                </div>
                            </div>

                            <div className="summary-card summary-card-class3">
                                <div className="ministry-photo-section"><img src="/assets/Images/publicity.png" className="ministry-photo" /></div>
                                <div className="summary-card-content ministry-info">
                                    <div className="brief-ministry-info">
                                        <h2>Publicity Ministry</h2>
                                        <p>Preparation and projection of audio visual contents to aid the activities of the congregation.</p>
                                    </div>

                                    <div className="connect-btn">
                                        <a href="/ministries-publicity" className="btn btn-light">Learn More<img src="/assets/svgs/icons/chevron-right.svg" className="ministry-icons" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Fellowship & Community */}
                    <div className="ministry-section" id="children">
                        <div className="ministry-header">
                            <h2>Fellowship & Community</h2>
                            <p>Serving our members and our neighbours with love.</p>
                        </div>

                        <div className="ministry-body">
                            <div className="summary-card summary-card-class4">
                                <div className="ministry-photo-section"><img src="/assets/Images/evangelism.png" className="ministry-photo" /></div>
                                <div className="summary-card-content ministry-info">
                                    <div className="brief-ministry-info">
                                        <h2>Evangelism Ministry</h2>
                                        <p>Reaching out to our local community through preaching of the gospel via door-to-door, open air and Annual lectures.</p>
                                    </div>
                                
                                    <div className="upcoming-events">
                                        <h5>UPCOMING EVENT</h5>
                                        <div className="event-info">
                                            <h4>Annual Bible Lectures</h4>
                                            <p>25th AUG - 30th AUG, {watYear}</p>
                                        </div>
                                    </div>

                                    <div className="connect-btn">
                                        <a href="/ministries-evangelism" className="btn btn-light">Learn More<img src="/assets/svgs/icons/chevron-right.svg" className="ministry-icons" /></a>
                                    </div>
                                </div>
                            </div>

                            <div className="summary-card summary-card-class5">
                                <div className="ministry-photo-section"><img src="/assets/Images/health.png" className="ministry-photo" /></div>
                                <div className="summary-card-content ministry-info">
                                    <div className="brief-ministry-info">
                                        <h2>Health Ministry</h2>
                                        <p>Promoting wellness in mind, body, and spirit. We offer health screenings, seminars, and counseling support.</p>
                                    </div>
                                
                                    <div className="upcoming-events">
                                        <h5>UPCOMING EVENT</h5>
                                        <div className="event-info">
                                            <h4>Immunization 0 - 5years</h4>
                                            <p>3rd JUN - 6th JUN, {watYear}</p>
                                        </div>
                                    </div>

                                    <div className="connect-btn">
                                        <a href="/ministries-health" className="btn btn-light">Learn More<img src="/assets/svgs/icons/chevron-right.svg" className="ministry-icons" /></a>
                                    </div>
                                </div>
                            </div>

                            <div className="summary-card summary-card-class6" hidden style={{ display: "none" }}>
                                <div className="ministry-photo-section"><img src="/assets/Images/mentorship.png" className="ministry-photo" alt="A church mentor and young adult discussing scripture" /></div>
                                <div className="summary-card-content ministry-info">
                                    <div className="brief-ministry-info">
                                        <h2>Guidance and Counseling Ministry</h2>
                                        <p>A faith-centered, compassionate space to talk through spiritual, personal, and family concerns and find support within the church community.</p>
                                    </div>
                                    <div className="connect-btn">
                                        <a href="/ministries-guidance" className="btn btn-light">Learn More<img src="/assets/svgs/icons/chevron-right.svg" className="ministry-icons" alt="" /></a>
                                    </div>
                                </div>
                            </div>

                            <div className="summary-card summary-card-class6">
                                <div className="ministry-photo-section"><img src="/assets/Images/sisters.png" className="ministry-photo" /></div>
                                <div className="summary-card-content ministry-info">
                                    <div className="brief-ministry-info">
                                        <h2>Sister's Ministry</h2>
                                        <p>A supportive space for women to connect, pray and grow through bible study and shared life experiences.</p>
                                    </div>

                                    <div className="upcoming-events">
                                        <h5>UPCOMING EVENT</h5>
                                        <div className="event-info">
                                            <h4>Sister's Lectures</h4>
                                            <p>2nd MAY, {watYear}</p>
                                        </div>
                                    </div>

                                    <div className="connect-btn">
                                        <a href="/ministries-sisters" className="btn btn-light">Learn More<img src="/assets/svgs/icons/chevron-right.svg" className="ministry-icons" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Next Generation */}
                    <div className="ministry-section" id="children">
                        <div className="ministry-header">
                            <h2>Nurturing the Next Generation</h2>
                            <p>Equipping our kids and teens with a foundation of faith.</p>
                        </div>
                        <div className="ministry-body">
                            <div className="summary-card summary-card-class1">
                                <div className="ministry-photo-section"><img src="/assets/Images/children.png" className="ministry-photo" /></div>
                                <div className="summary-card-content ministry-info">
                                    <div className="brief-ministry-info">
                                        <h4>AGES 3-12</h4>
                                        <h2>Children's Ministry</h2>
                                        <p>Building a foundation of faith through stories, play, and creative learning while ensure a safe and fun environment every Sunday.</p>
                                    </div>
                                    <div className="connect-btn">
                                        <a href="/ministries-children" className="btn btn-light">Learn More<img src="/assets/svgs/icons/chevron-right.svg" className="ministry-icons" /></a>
                                    </div>
                                </div>
                            </div>

                            <div className="summary-card summary-card-class2">
                                <div className="ministry-photo-section"><img src="/assets/Images/youth.png" className="ministry-photo" /></div>
                                <div className="summary-card-content ministry-info">
                                    <div className="brief-ministry-info">
                                        <h4>TEENS & YOUNG ADULTS</h4>
                                        <h2>Youth Ministry</h2>
                                        <p>Empowering young people to lead and grow in their relationship with Christ through relevant teaching, activities and outings.</p>
                                    </div>
                                    <div className="connect-btn">
                                        <a href="/ministries-youth" className="btn btn-light">Learn More<img src="/assets/svgs/icons/chevron-right.svg" className="ministry-icons" /></a>
                                    </div>
                                </div>
                            </div>

                            <div className="summary-card summary-card-class5" hidden style={{ display: "none" }}>
                                <div className="ministry-photo-section"><img src="/assets/Images/singles.png" className="ministry-photo" /></div>
                                <div className="summary-card-content ministry-info">
                                    <div className="brief-ministry-info">
                                        <h4>SINGLES</h4>
                                        <h2>Singles Ministry</h2>
                                        <p>Supporting and connecting singles to fellowship with home-building events while understanding the Lord's will for their lives.</p>
                                    </div>

                                    <div className="connect-btn">
                                        <a href="/ministries-singles" className="btn btn-light">Learn More<img src="/assets/svgs/icons/chevron-right.svg" className="ministry-icons" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Future Story */}
        <section className="section">
            <div className="container">
                <div className="connect">
                    <div className="connect-info">
                        <h2>Don't see what you are looking for?</h2>
                        <p>We have many more ways to get involved in church activities. Reach out to our secretary to find your perfect fit.</p>
                    </div>
                    <div className="connect-btn">
                        <a href="/about-minister" className="btn btn-light">
                          Get Directions
                          <img src="/assets/svgs/icons/chevron-right.svg" alt="" width={16} height={16} className="cta-icon" />
                        </a>
                        <a href="https://wa.me/2348069553181?text=Hello%20Bro.%20Ogbu%20Otola%2C%20my%20name%20is%20%5BYour%20Name%5D.%20I%20am%20reaching%20out%20to%20learn%20how%20I%20can%20get%20involved%20in%20a%20ministry." target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                          <img src="/assets/svgs/icons/phone.svg" alt="" width={16} height={16} className="contact-icon cta-icon" />
                          <span>Contact Preacher</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    </>
  );
}
