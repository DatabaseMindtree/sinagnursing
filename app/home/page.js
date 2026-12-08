"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import "./home.css";

const services = [
  {
    title: "Nursing Registration — New Zealand",
    subtitle: "NCNZ Registration Pathway",
    desc: "Full support through the Nursing Council of New Zealand registration process — from initial assessment and documentation through to final approval.",
    tags: ["NCNZ", "Registration", "Documentation"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "UK & Ireland Nurses — New Zealand",
    subtitle: "Equivalence Pathway to NZ",
    desc: "Dedicated support pathway for nurses registered in the UK and Ireland to transition their qualifications and practice to New Zealand.",
    tags: ["NCNZ", "UK / Ireland", "Equivalence"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m17 2 4 4-4 4" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <path d="m7 22-4-4 4-4" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
  {
    title: "CGFNS Certification",
    subtitle: "Commission on Graduates of Foreign Nursing Schools",
    desc: "Comprehensive support through the CGFNS certification process — a key credential for nurses seeking licensure in the United States and other countries.",
    tags: ["CGFNS", "USA", "Certification"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="6" />
        <path d="M9.5 13.5 7 22l5-3 5 3-2.5-8.5" />
      </svg>
    ),
  },
  {
    title: "Flight Tickets",
    subtitle: "International Travel Booking",
    desc: "Relocating for work should not add to your stress. We assist in booking cost-effective international flights aligned with your joining dates and visa requirements.",
    tags: ["Travel Planning", "Visa-Aligned Dates", "Departure Support"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-1 .1-1.3.5l-.7.9c-.3.5-.2 1.1.3 1.4L9 12l-2 3H3l-1 2 3 1 1 3 2-1v-4l3-2 3.1 5.9c.3.5.9.6 1.4.3l.9-.7c.4-.3.6-.8.4-1.3z" />
      </svg>
    ),
  },
  {
    title: "CV & Cover Letter Preparation",
    subtitle: "Professional Resume Building",
    desc: "We craft professional, ATS-friendly CVs and cover letters tailored precisely to your target job description and the standards of your destination country.",
    tags: ["NZ Format", "Clinical Highlight", "ATS Friendly"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    title: "Visa Assistance",
    subtitle: "Work Visa Application Support",
    desc: "Navigating immigration paperwork can be overwhelming. We guide you through the correct visa category for your nursing role and provide full documentation checklists.",
    tags: ["Documentation", "Work Visa", "Application Support"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <circle cx="8" cy="12" r="2.2" />
        <path d="M13 9h6" />
        <path d="M13 12h6" />
        <path d="M13 15h4" />
      </svg>
    ),
  },
  {
    title: "Accommodation & Transportation",
    subtitle: "Housing & Travel Arrangements",
    desc: "Finding a safe and comfortable place to stay when you first arrive is critical. We help nurses secure short-term and long-term accommodation close to their workplace.",
    tags: ["Short-term", "Long-term", "Near Hospital"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    title: "AHPRA Registration",
    subtitle: "Australian Health Practitioner",
    desc: "Step-by-step guidance through the AHPRA registration process for internationally qualified nurses — covering all documentation, English requirements, and skills assessment.",
    tags: ["AHPRA", "Australia", "Skills Assessment"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2 4 6v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const courses = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2 2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "IQN Training Program",
    subtitle: "International Qualifications in Nursing",
    desc: "Top-tier preparation featuring mock tests, live and recorded classes, and a dedicated mobile app available on both iOS and Android.",
    tags: ["Mock Tests", "Live Classes", "Mobile App"],
    href: "/courses/iqn",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 2v4" />
        <path d="M6 6a4 4 0 0 0 4 4h0a4 4 0 0 0 4-4" />
        <path d="M14 6v2a6 6 0 0 1-6 6v0" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
    title: "OSCE Training",
    subtitle: "Objective Structured Clinical Examination",
    desc: "Premier clinical exam preparation delivered through our state-of-the-art facilities in Kerala, fully aligned with NCNZ standards.",
    tags: ["Clinical Skills", "Station Practice", "Mock Exams"],
    href: "/courses/osce",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 10 12 5 2 10l10 5 10-5z" />
        <path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
      </svg>
    ),
    title: "OET Preparation",
    subtitle: "Occupational English Test — Online & Offline",
    desc: "Tailored Occupational English Test coaching to meet your language proficiency requirements with confidence — across reading, writing, listening, and speaking.",
    tags: ["Writing", "Speaking", "Healthcare English"],
    href: "/courses/oet",
  },
];

const appHighlights = [
  {
    text: "Live & recorded OET / IQN / OSCE classes",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m10 8 6 4-6 4V8z" />
        <rect x="3" y="4" width="18" height="16" rx="3" />
      </svg>
    ),
  },
  {
    text: "Full-length mock tests with instant results",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 20h18" />
        <path d="M6 20v-5" />
        <path d="M12 20V9" />
        <path d="M18 20V4" />
      </svg>
    ),
  },
  {
    text: "Study materials & progress tracking",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    text: "Direct chat support with mentors",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

export default function HomePage() {
  const rootRef = useRef(null);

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

  return (
    <div ref={rootRef}>
    <section className="hero-split">
      <div className="hero-col-visual">
        <div className="hero-visual hero-anim hero-anim-image">
          <div className="hero-image-box">
            <Image
              src="/img/qualified-nurses.png"
              alt="Qualified nurses"
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>
      <div className="hero-col-text">
        <h1 className="hero-split-title hero-anim hero-anim-title">
          Your Trusted Nursing Career Partner | SINAG
        </h1>
        <div className="hero-tag-row">
          {[
            "OSCE Training",
            "IQN Training",
            "OET Training",
            "IELTS",
            "New Zealand Nursing Registration",
            "Australia Nursing Registration",
            "Australia PR Services",
            "Job Support for Nurses",
            "Visa Assistance",
            "Flight Tickets",
            "Accommodation and Transportation",
          ].map((tag, i) => (
            <span
              className="hero-tag hero-anim hero-anim-tag"
              style={{ animationDelay: `${0.3 + i * 0.06}s` }}
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
        <a href="/contact" className="hero-pill-btn hero-anim hero-anim-btn">
          Start your nursing journey
        </a>
      </div>
    </section>

    <section className="courses">
      <div className="courses-header reveal">
        <h2 className="courses-heading">Our Courses</h2>
      </div>
      <div className="courses-grid">
        {courses.map((course, i) => (
          <div
            className="course-card reveal"
            style={{ transitionDelay: `${i * 0.1}s` }}
            key={course.title}
          >
            <div className="course-icon">{course.icon}</div>
            <h3 className="course-title">{course.title}</h3>
            <p className="course-subtitle">{course.subtitle}</p>
            <p className="course-desc">{course.desc}</p>
            <div className="course-tags">
              {course.tags.map((tag) => (
                <span className="course-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <a href={course.href} className="course-link">
              Learn More
              <span className="course-link-arrow">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </span>
            </a>
          </div>
        ))}
      </div>
    </section>

    <section className="app-promo">
      <div className="app-promo-text reveal">
        <span className="app-promo-eyebrow">
          <span className="app-promo-eyebrow-dot" />
          Available Now
        </span>
        <h2 className="app-promo-heading">
          Explore Our <span className="app-promo-heading-accent">App</span>
        </h2>
        <p className="app-promo-desc">
          Access mock tests, live classes, study materials, and track your exam
          progress — all from your phone. Available on iOS and Android.
        </p>
        <ul className="app-promo-list">
          {appHighlights.map((item, i) => (
            <li
              key={item.text}
              className="reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="app-promo-check">{item.icon}</span>
              {item.text}
            </li>
          ))}
        </ul>
        <div className="app-promo-stores">
          <Link href="/contact" className="app-store-btn">
            <span className="app-store-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.365 1.43c0 1.14-.468 2.221-1.221 2.996-.822.853-2.17 1.52-3.293 1.428-.144-1.096.42-2.244 1.168-2.973C13.86 1.98 15.21 1.33 16.365 1.43zM20.76 17.24c-.47 1.06-.69 1.53-1.29 2.47-.84 1.31-2.02 2.95-3.49 2.96-1.3.02-1.64-.85-3.4-.84-1.76.01-2.13.86-3.43.84-1.47-.02-2.59-1.49-3.43-2.8-2.35-3.66-2.6-7.96-1.15-10.25.93-1.47 2.46-2.33 3.9-2.33 1.46 0 2.38.9 3.59.9 1.17 0 1.89-.9 3.59-.9 1.27 0 2.62.69 3.58 1.89-3.15 1.73-2.64 6.23.34 7.11z" />
              </svg>
            </span>
            <strong>App Store</strong>
          </Link>
          <Link href="/contact" className="app-store-btn">
            <span className="app-store-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="m3 3 11 9-11 9V3z" fill="currentColor" stroke="none" />
                <path d="m14 12 4-2.5L21 12l-3 2.5-4-2.5z" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <strong>Google Play</strong>
          </Link>
        </div>
      </div>
      <div className="app-promo-visual reveal">
        <div className="app-promo-card app-promo-card-back app-float-a">
          <Image src="/app/App_04.jpg" alt="IQN Advanced Course" fill sizes="(max-width: 900px) 70vw, 340px" />
        </div>
        <div className="app-promo-card app-promo-card-front app-float-b">
          <Image src="/app/App_02.jpg" alt="OSCE Live Class" fill sizes="(max-width: 900px) 70vw, 340px" />
        </div>
        <span className="app-promo-ring app-ring-a" />
        <span className="app-promo-ring app-ring-b" />
      </div>
    </section>

    <section className="services-section">
      <div className="services-header reveal">
        <h2 className="services-heading">Our Services</h2>
        <p className="services-subheading">
          End-to-end support for every step of your nursing career journey abroad.
        </p>
      </div>
      <div className="services-grid">
        {services.map((service, i) => (
          <div
            className="service-card reveal"
            style={{ transitionDelay: `${(i % 4) * 0.08}s` }}
            key={service.title}
          >
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-subtitle">{service.subtitle}</p>
            <p className="service-desc">{service.desc}</p>
            <div className="service-tags">
              {service.tags.map((tag) => (
                <span className="service-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}
