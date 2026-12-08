"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import "./contact.css";

const WorldMap = dynamic(() => import("react-svg-worldmap"), { ssr: false });

const highlightedCountries = [
  { country: "in", value: 1 },
  { country: "au", value: 1 },
  { country: "nz", value: 1 },
];

const mapPins = [
  { coordinates: [78, 22], caption: "India", countryCode: "IN" },
  { coordinates: [134, -25], caption: "Australia", countryCode: "AU" },
  { coordinates: [172, -41], caption: "New Zealand", countryCode: "NZ" },
];

const quickContacts = [
  {
    label: "India Office",
    value: "+91 97700 00000",
    href: "tel:+919770000000",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: "NZ Office",
    value: "+64 22 000 0000",
    href: "tel:+64220000000",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "info@sinagnursing.com",
    href: "mailto:info@sinagnursing.com",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: "Quick Response",
    href: "https://wa.me/64220000000",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-4.3-1.2L3 20l1.2-5.2A8.4 8.4 0 0 1 3 11.5 8.5 8.5 0 0 1 11.5 3 8.5 8.5 0 0 1 21 11.5Z" />
      </svg>
    ),
  },
];

const offices = [
  {
    country: "India",
    badge: "IN",
    city: "Kerala",
    address: "Olivet, M.C. Road, Panavely, Kottarakkara, Kollam, Kerala 691532",
    phone: "+91 97700 00000",
    tel: "tel:+919770000000",
    email: "info@sinagnursing.com",
    mapQuery: "Olivet+MC+Road+Panavely+Kottarakkara+Kollam+Kerala",
  },
  {
    country: "New Zealand",
    badge: "NZ",
    city: "Christchurch",
    address: "63 Wrights Road, Middleton, Christchurch",
    phone: "+64 22 000 0000",
    tel: "tel:+64220000000",
    email: "info@sinagnursing.com",
    mapQuery: "63+Wrights+Road+Middleton+Christchurch",
  },
  {
    country: "New Zealand",
    badge: "NZ",
    city: "Auckland",
    address: "30/167 Whitney Street, Blockhouse Bay, Auckland, 0600",
    phone: "+64 21 000 0000",
    tel: "tel:+64210000000",
    email: "info@sinagnursing.com",
    mapQuery: "30/167+Whitney+Street+Blockhouse+Bay+Auckland",
  },
];

export default function Page() {
  const rootRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    const elements = rootRef.current.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = mapRef.current;
    if (!container) return;

    const fitSvg = () => {
      const svg = container.querySelector("svg");
      if (!svg || svg.dataset.fitted) return false;
      const w = parseFloat(svg.getAttribute("width"));
      const h = parseFloat(svg.getAttribute("height"));
      if (!w || !h) return false;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.dataset.fitted = "true";
      return true;
    };

    if (fitSvg()) return;

    const observer = new MutationObserver(() => {
      if (fitSvg()) observer.disconnect();
    });
    observer.observe(container, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef}>
      <div className="contact-page-map" aria-hidden="true" ref={mapRef}>
        <WorldMap
          data={highlightedCountries}
          color="#1b6b93"
          theme="atlas"
          size={1000}
          frame={false}
          richInteraction={false}
          pins={mapPins}
          pinColor="#0b3a56"
          pinTextColor="#0b3a56"
          pinOutlineColor="#ffffff"
        />
      </div>

      <section className="contact-hero">
        <div className="contact-hero-map" aria-hidden="true">
          <svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet">
            <defs>
              <pattern id="worldDots" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="2" fill="#bcdcee" />
              </pattern>
              <clipPath id="worldClip">
                <path d="M120,70 C170,40 230,45 260,75 C290,100 275,130 240,145 C260,160 250,190 215,195 C185,200 160,185 150,160 C120,170 90,155 85,125 C80,100 95,80 120,70 Z" />
                <path d="M210,220 C240,210 265,230 270,265 C275,300 260,330 245,360 C235,385 215,400 200,385 C185,370 190,340 185,310 C180,280 185,245 210,220 Z" />
                <path d="M470,80 C510,65 545,75 555,100 C565,120 545,135 520,140 C530,155 515,170 495,165 C470,160 460,140 460,120 C455,105 460,90 470,80 Z" />
                <path d="M470,170 C510,160 545,180 550,220 C555,260 545,300 530,340 C520,365 500,385 480,370 C465,355 470,320 465,285 C460,245 455,200 470,170 Z" />
                <path d="M580,60 C650,30 740,40 800,80 C850,110 860,150 830,175 C850,195 835,225 800,230 C810,255 785,280 750,270 C720,290 680,280 660,255 C630,265 600,250 595,220 C565,210 560,180 580,150 C560,130 565,100 580,60 Z" />
                <path d="M780,330 C810,315 845,325 855,350 C865,375 845,395 815,395 C790,400 765,390 760,370 C750,350 760,335 780,330 Z" />
              </clipPath>
            </defs>
            <rect width="1000" height="500" fill="url(#worldDots)" clipPath="url(#worldClip)" />
          </svg>
        </div>
        <div className="contact-hero-content reveal">
          <span className="contact-hero-badge">CONTACT US</span>
          <h1 className="contact-hero-title">
            Get in <em>Touch</em>
          </h1>
          <p className="contact-hero-subtitle">
            We&apos;re here to guide you every step of the way. Reach out to
            our offices across New Zealand and India.
          </p>
        </div>

        <div className="quick-contacts">
          {quickContacts.map((c) => (
            <a
              href={c.href}
              className="quick-contact-card"
              key={c.label}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              <span className="quick-contact-icon">{c.icon}</span>
              <span className="quick-contact-text">
                <span className="quick-contact-label">{c.label}</span>
                <span className="quick-contact-value">{c.value}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="offices-section">
        <div className="offices-header reveal">
          <span className="offices-kicker">Our Offices</span>
          <h2 className="offices-heading">Find Us Near You</h2>
        </div>
        <div className="offices-grid">
          {offices.map((o, i) => (
            <div
              className="office-card reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
              key={o.city}
            >
              <div className="office-card-top">
                <span className="office-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <h3 className="office-city">{o.city}</h3>
                  <p className="office-country">{o.country}</p>
                </div>
                <span className="office-badge">{o.badge}</span>
              </div>
              <p className="office-address">{o.address}</p>
              <a href={o.tel} className="office-phone">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {o.phone}
              </a>
              <a href={`mailto:${o.email}`} className="office-email">
                {o.email}
              </a>
              <a
                href={`https://maps.google.com/?q=${o.mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="office-map-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                View on Map
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-form-section">
        <div className="contact-form-header reveal">
          <span className="offices-kicker">Get Started</span>
          <h2 className="offices-heading">Send Us a Message</h2>
        </div>
        <form
          className="contact-form reveal"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your full name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+64 00 000 0000"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="course">Course Interested In</label>
              <select id="course" name="course" defaultValue="">
                <option value="" disabled>
                  Select a course
                </option>
                <option value="iqn">IQN Training Program</option>
                <option value="osce">OSCE Training</option>
                <option value="oet">OET Preparation</option>
                <option value="registration">Nursing Registration</option>
                <option value="visa">Visa Assistance</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <button type="submit" className="form-submit-btn">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
