"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [dismissedDropdown, setDismissedDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const aboutDropdownRef = useRef<HTMLLIElement>(null);
  const ministriesDropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!dismissedDropdown) return;
    const handlePointerMove = (e: MouseEvent) => {
      const activeRef =
        dismissedDropdown === "about" ? aboutDropdownRef : ministriesDropdownRef;
      if (activeRef.current && !activeRef.current.contains(e.target as Node)) {
        setDismissedDropdown(null);
      }
    };
    document.addEventListener("mousemove", handlePointerMove, { passive: true });
    return () => document.removeEventListener("mousemove", handlePointerMove);
  }, [dismissedDropdown]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname === `${href}/`;
  };

  const isAboutActive = pathname.startsWith("/about-");
  const isMinistriesActive = pathname.startsWith("/ministries-");

  const toggleDropdown = (name: string) => {
    if (typeof window !== "undefined" && window.innerWidth <= 768) {
      setOpenDropdown((prev) => (prev === name ? null : name));
    }
  };

  const closeMenu = (dropdownName?: string) => {
    setMenuOpen(false);
    setOpenDropdown(null);
    if (dropdownName) {
      setDismissedDropdown(dropdownName);
    }
  };

  return (
    <nav className="navbar" ref={navRef}>
      <div className="nav-container">
        <Link href="/" className="logo-link" onClick={() => closeMenu()}>
          <img
            src="/assets/svgs/complete-logo-1.svg"
            alt="Church of Christ, Lawanson Logo"
            className="nav-logo"
          />
        </Link>

        <button
          className={`nav-toggle${menuOpen ? " active" : ""}`}
          id="navToggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <div className="line1"></div>
          <div className="line2"></div>
          <div className="line3"></div>
        </button>

        <ul className={`nav-menu${menuOpen ? " active" : ""}`} id="navMenu">
          <li
            ref={aboutDropdownRef}
            className={`nav-item dropdown${openDropdown === "about" ? " active" : ""}${dismissedDropdown === "about" ? " dropdown--dismissed" : ""}`}
            onClick={() => toggleDropdown("about")}
          >
            <div
              className={`nav-link dropdown-toggle${isAboutActive ? " active" : ""}`}
            >
              About Us
              <img
                src="/assets/svgs/icons/chevron-down.svg"
                className={`dropdown-toggle-icon${isAboutActive ? " active" : ""}`}
                alt=""
              />
            </div>
            <div className="dropdown-menu">
              <Link
                href="/about-who-we-are"
                className={`dropdown-item${isActive("/about-who-we-are") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("about");
                }}
              >
                Who We Are
              </Link>
              <Link
                href="/about-history"
                className={`dropdown-item${isActive("/about-history") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("about");
                }}
              >
                Our History
              </Link>
              <Link
                href="/about-beliefs"
                className={`dropdown-item${isActive("/about-beliefs") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("about");
                }}
              >
                Our Beliefs
              </Link>
              <Link
                href="/about-minister"
                className={`dropdown-item${isActive("/about-minister") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("about");
                }}
              >
                Meet Our Minister
              </Link>
              <Link
                href="/about-leaders"
                className={`dropdown-item${isActive("/about-leaders") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("about");
                }}
              >
                Church Leaders
              </Link>
            </div>
          </li>

          <li className="nav-item">
            <Link
              href="/worship"
              className={`nav-link${isActive("/worship") ? " active" : ""}`}
              onClick={() => closeMenu()}
            >
              Worship &amp; Services
            </Link>
          </li>

          <li
            ref={ministriesDropdownRef}
            className={`nav-item dropdown${openDropdown === "ministries" ? " active" : ""}${dismissedDropdown === "ministries" ? " dropdown--dismissed" : ""}`}
            onClick={() => toggleDropdown("ministries")}
          >
            <div
              className={`nav-link dropdown-toggle${isMinistriesActive ? " active" : ""}`}
            >
              Ministries
              <img
                src="/assets/svgs/icons/chevron-down.svg"
                className={`dropdown-toggle-icon${isMinistriesActive ? " active" : ""}`}
                alt=""
              />
            </div>
            <div className="dropdown-menu dropdown-menu--columns">
              <Link
                href="/ministries-all"
                className={`dropdown-item${isActive("/ministries-all") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                All Ministries
              </Link>
              <Link
                href="/ministries-secretariat"
                className={`dropdown-item${isActive("/ministries-secretariat") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                Secretariat
              </Link>
              <Link
                href="/ministries-finance"
                className={`dropdown-item${isActive("/ministries-finance") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                Finance
              </Link>
              <Link
                href="/ministries-infrastructure"
                className={`dropdown-item${isActive("/ministries-infrastructure") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                Infrastructure
              </Link>
              <Link
                href="/ministries-evangelism"
                className={`dropdown-item${isActive("/ministries-evangelism") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                Evangelism
              </Link>
              <Link
                href="/ministries-health"
                className={`dropdown-item${isActive("/ministries-health") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                Health
              </Link>
              <Link
                href="/ministries-guidance"
                className={`dropdown-item${isActive("/ministries-guidance") ? " active" : ""}`}
                hidden
                style={{ display: "none" }}
              >
                Guidance and Counseling
              </Link>
              <Link
                href="/ministries-publicity"
                className={`dropdown-item${isActive("/ministries-publicity") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                Publicity
              </Link>
              <Link
                href="/ministries-sisters"
                className={`dropdown-item${isActive("/ministries-sisters") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                Sisters
              </Link>
              <Link
                href="/ministries-youth"
                className={`dropdown-item${isActive("/ministries-youth") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                Youth
              </Link>
              <Link
                href="/ministries-children"
                className={`dropdown-item${isActive("/ministries-children") ? " active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                Children
              </Link>
              <Link
                href="/ministries-singles"
                className={`dropdown-item${isActive("/ministries-singles") ? " active" : ""}`}
                hidden
                style={{ display: "none" }}
                onClick={(e) => {
                  e.stopPropagation();
                  closeMenu("ministries");
                }}
              >
                Singles
              </Link>
            </div>
          </li>

          <li className="nav-item">
            <Link
              href="/announcements"
              className={`nav-link${isActive("/announcements") ? " active" : ""}`}
              onClick={() => closeMenu()}
            >
              Announcements
            </Link>
          </li>
          <li className="nav-item">
            <Link
              href="/resources"
              className={`nav-link${isActive("/resources") ? " active" : ""}`}
              onClick={() => closeMenu()}
            >
              Resources
            </Link>
          </li>
          <li className="nav-item">
            <Link
              href="/contact"
              className={`nav-link${isActive("/contact") ? " active" : ""}`}
              onClick={() => closeMenu()}
            >
              Contact
            </Link>
          </li>
          <div className="nav-btn">
            <Link
              href="/give"
              className="btn btn-light nav-cta"
              onClick={(e) => {
                e.stopPropagation();
                closeMenu("ministries");
              }}
            >
              Give Now
            </Link>
          </div>
        </ul>
      </div>
    </nav>
  );
}
