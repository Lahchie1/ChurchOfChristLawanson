# Church of Christ, Lawanson — Image & Banner Dimensions Guide

This document lists every image on the website that may be updated periodically (weekly/monthly/yearly banners, event flyers, leadership photos, and page heroes), along with its exact **recommended pixel dimensions**, **aspect ratio**, **safe-zone rules**, and **file path** so replacements fit cleanly without awkward cropping or cut-off text.

---

## 1. Homepage Hero Slider (`index.html`)
These 5 banners rotate in `.hero-slider` using `background-size: cover; background-position: center;`.

| Slot | Current File | Recommended Size | Aspect Ratio | Safe Zone & Design Rules |
| :--- | :--- | :--- | :--- | :--- |
| Slide 1 (Welcome) | `assets/Images/slide1.png` | **1920 × 900 px** | `2.13 : 1` | Keep all text, logos, and faces inside the **center 65% width** and **middle 70% height**. On tablets (`769px–1024px`, height `400px`) and mobile (`≤768px`, height `295px` / `240px`), the left and right edges crop first. |
| Slide 2 (Preacher Support) | `assets/Images/slide2.png` | **1920 × 900 px** | `2.13 : 1` | Same center safe zone (`1250 × 630 px` centered). |
| Slide 3 (Sisters' / Special Event) | `assets/Images/sisters-lectures.png` | **1920 × 900 px** | `2.13 : 1` | Avoid placing event dates or headlines near the top/bottom 15% or outer 17% edges. |
| Slide 4 | `assets/Images/slide4.png` | **1920 × 900 px** | `2.13 : 1` | Same center safe zone. |
| Slide 5 | `assets/Images/slide5.png` | **1920 × 900 px** | `2.13 : 1` | Same center safe zone. |

> **Tip for Event Flyers in the Hero Slider:** Because the container height shrinks from `900px` on desktop to `240px–295px` on mobile, **never place text near the outer edges** of a `1920×900` banner. Keep the key message centered.

---

## 2. Page Hero Banners (All Subpages)
Every subpage `.page-hero` uses a full-bleed background image (`width: 100%; height: 100%; object-fit: cover;`) with **white text aligned on the left** (`max-width: 640px`).

| Page | Current File | Recommended Size | Aspect Ratio | Safe Zone & Design Rules |
| :--- | :--- | :--- | :--- | :--- |
| Who We Are | `assets/Images/hero-who-we-are.png` | **1344 × 756 px** *(or 1920 × 1080 px)* | `16 : 9` | **Left 45% dark & uncluttered** for white text legibility; main visual subject on the **right 55%**. |
| Our History | `assets/Images/hero-history.png` | **1344 × 756 px** | `16 : 9` | Left 45% dark/clean; subject on right. |
| Our Beliefs | `assets/Images/sola-scriptura.png` | **1344 × 756 px** *(current: 1110×548)* | `16 : 9` | Left 45% dark/clean; subject on right. |
| Meet Our Minister | `assets/Images/hero-minister.png` | **1344 × 756 px** | `16 : 9` | Left 45% dark/clean; subject on right. |
| Church Leaders | `assets/Images/hero-leaders.png` | **1344 × 756 px** | `16 : 9` | Left 45% dark/clean; subject on right. |
| Worship & Services | `assets/Images/hero-worship.png` | **1344 × 756 px** | `16 : 9` | Left 45% dark/clean; subject on right. |
| Announcements | `assets/Images/hero-announcements.png` | **1344 × 756 px** | `16 : 9` | Left 45% dark/clean; subject on right. |
| Resources | `assets/Images/resources.png` | **1344 × 756 px** *(current: 526×350)* | `16 : 9` | Left 45% dark/clean; subject on right. |
| Contact Us | `assets/Images/hero-contact.png` | **1344 × 756 px** | `16 : 9` | Left 45% dark/clean; subject on right. |
| Give | `assets/Images/giving.png` | **1344 × 756 px** *(current: 526×350)* | `16 : 9` | Left 45% dark/clean; subject on right. |
| All Ministries | `assets/Images/hero-ministries.png` | **1344 × 756 px** | `16 : 9` | Left 45% dark/clean; subject on right. |
| Finance Ministry | `assets/Images/hero-finance.png` | **1344 × 756 px** | `16 : 9` | Left 45% dark/clean; subject on right. |
| Other Ministry Pages | `assets/Images/<ministry>.png` | **1344 × 756 px** | `16 : 9` | Use `16:9` landscape photos with a dark left side and no embedded text. |

---

## 3. Seasonal / Annual Theme & Feature Banners

| Location | Current File | Recommended Size | Aspect Ratio | Safe Zone & Design Rules |
| :--- | :--- | :--- | :--- | :--- |
| **Resources — Yearly Theme Banner** (`resources.html`) | `assets/Images/theme.png` | **1080 × 960 px** *(or 1000 × 880 px)* | `1.13 : 1` *(nearly square)* | Rendered in `.resources-image` (`580px` wide on desktop, `200px` tall full-width on mobile). Keep focal subject centered vertically and horizontally. |
| **Resources — Hero Split** (`resources.html`) | `assets/Images/grow-in-knowledge.png` | **1052 × 588 px** *(or 1280 × 720 px)* | `16 : 9` | Landscape photo; keep focal subject in the middle 75%. |
| **Who We Are — Congregation Photo** (`about-who-we-are.html`) | `assets/Images/about-us.png` | **1200 × 800 px** *(current: 1024×683)* | `3 : 2` | Rendered with `object-fit: cover; object-position: center 35%;`. **Avoid text-heavy flyers** here—use a clean photograph of the congregation or building. |
| **Meet Our Minister — Portrait** (`about-minister.html`) | `assets/Images/minister.png` | **1000 × 1000 px** *(current: 1109×1100)* | `1 : 1` *(square)* | Cropped into a `250 × 250 px` **circle** (`border-radius: 50%`). Center the face slightly above middle (`40%` from top) with breathing room around the head and shoulders. |

---

## 4. Upcoming Events & Announcement Cards (`announcements.html`)

| Location | Current File | Recommended Size | Aspect Ratio | Safe Zone & Design Rules |
| :--- | :--- | :--- | :--- | :--- |
| Event 1 (e.g. Youth Fellowship) | `assets/Images/youth fellowship.png` | **800 × 533 px** *(or 1052 × 700 px)* | `3 : 2` | Rendered at `200px` wide on desktop and full-width on mobile (`≤480px`). Use photos without small edge text. |
| Event 2 (e.g. Sisters' Retreat) | `assets/Images/sisters-retreat.png` | **800 × 533 px** | `3 : 2` | Same `3:2` landscape framing. |
| Event 3 (e.g. Evangelism Outreach) | `assets/Images/evangelism-outreach.png` | **800 × 533 px** | `3 : 2` | Same `3:2` landscape framing. |
| Homepage Card Thumbnails (`index.html`) | `about-us.png`, `worship.png`, `ministries.png`, `announcement.png`, `resources.png`, `giving.png`, `contact.png` | **800 × 533 px** | `3 : 2` | Displayed inside `.summary-card-image` (`height: 200px`, `object-fit: cover`). Keep subjects centered. |
| Belief Cards (`about-beliefs.html`) | `sola-scriptura.png`, `salvation.png`, `a-capella.png`, `lords-supper.png`, `worship.png`, `restoration.png` | **800 × 533 px** *(or `16:9`)* | `3 : 2` | Displayed at `height: 200px` (`180px` on mobile) with `object-fit: cover`. |

---

## 5. Brand & Favicon Assets

| Asset | File Path | Recommended Size | Format | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Website Favicon & Link Preview (`og:image`) | `assets/Images/COCL-Logomark.png` & `assets/svgs/COCL-Logomark.svg` | **512 × 512 px** *(or 1200 × 630 px for wide OG preview)* | PNG & SVG | Used for browser tab icon, Apple touch icon, and WhatsApp/social link previews. |
| Navbar Logo | `assets/svgs/complete-logo-1.svg` | Vector (height `40px` in nav) | SVG | Scales cleanly at any resolution. |
| Footer Logo | `assets/svgs/complete-logo-h-2.svg` | Vector (width `200px` in footer) | SVG | White/light variant for dark navy footer. |
| Attendance / Footer Backgrounds | `assets/Images/attendance-section.png`, `assets/Images/footer.png` | **1920 × 900 px** | `2.13 : 1` | Atmospheric wide background textures/photos. |

---

## Quick Checklist Before Replacing Any Image
1. **Match the exact aspect ratio** (`2.13:1` for homepage hero slides, `16:9` for page heroes, `1:1` for minister portrait, `3:2` for event/feature cards).
2. **Keep text inside the center safe zone** on `1920×900` hero slides so mobile screens (`≤768px`) never crop titles or dates.
3. **Use `.png` or `.webp` / compressed `.jpg`** (keep file sizes under **500 KB** where possible for fast mobile loading).
4. **Keep the exact filename** when replacing an existing image, or update the `src` / `background-image` path in the corresponding `.html` file.
