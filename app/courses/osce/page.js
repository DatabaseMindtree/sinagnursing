"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import "../courses.css";
import "./osce.css";

const heroStats = [
  { value: "500+", label: "Nurses Trained" },
  { value: "95%", label: "Success Rate" },
  { value: "1:1", label: "Mentor Support" },
  { value: "Online + NZ", label: "Training" },
];

const stationRhythm = [
  { value: "2", label: "min · read" },
  { value: "8", label: "min · scenario" },
  { value: "2", label: "min · move" },
];

const stationSkills = [
  "Mental health assessment",
  "Physiological assessment",
  "Emergency management",
  "Managing the deteriorating patient",
  "Professional responsibility",
  "Clinical skills",
  "Communication & teamwork",
  "Planning nursing care",
];

const whyChristchurch = [
  {
    icon: "🎯",
    title: "Proximity to the exam venue",
    desc: "Train and sit your OSCE in the same city — no last-minute flights, no unfamiliar surroundings.",
  },
  {
    icon: "🏠",
    title: "Accommodation arranged",
    desc: "Premium, centrally heated accommodation with meals included for your entire training and exam period.",
  },
  {
    icon: "🔬",
    title: "Stay & study on one campus",
    desc: "Your rooms and our 24×7 OSCE training lab share the same campus.",
  },
  {
    icon: "✈️",
    title: "Airport pickup & transfers",
    desc: "We collect you from the airport and run university transfers — 8 trips, all arranged.",
  },
  {
    icon: "👥",
    title: "Individual attention",
    desc: "Sessions are capped at 20 nurses, with individual performance assessment and correction.",
  },
  {
    icon: "💡",
    title: "Time & cost efficiency",
    desc: "Training, accommodation, meals, transport, and the exam — one location, one trusted partner.",
  },
];

const plans = [
  {
    name: "2-Week Complete",
    tagline: "14 days · includes OPC & exam period",
    price: "$1,499",
    priceNote: "+ GST · NZD",
    features: [
      "2 weeks premium accommodation with meals & heating",
      "24×7 access to the OSCE training lab",
      "Individual performance assessment and correction",
      "Airport pick-up & drop-off",
      "University transfers for OPC & examination — 8 trips",
      "Unlimited online OSCE classes upon registration",
    ],
    featured: true,
  },
  {
    name: "3-Week Extended",
    tagline: "21 days · extra week of lab practice",
    price: "$1,999",
    priceNote: "+ GST · NZD",
    features: [
      "3 weeks premium accommodation with meals & heating",
      "24×7 access to the OSCE training lab",
      "Extra week of station practice and personal correction",
      "Airport pick-up & drop-off",
      "University transfers for OPC & examination — 8 trips",
      "Unlimited online OSCE classes upon registration",
    ],
    featured: false,
  },
];

const communicationTopics = [
  "Patient-centred conversation — empathy, active listening, reassurance",
  "Explaining procedures and gaining informed consent clearly",
  "Communicating with distressed, anxious, or deteriorating patients",
  "Team handovers and speaking up — ISBAR-style structure",
  "NZ ward vocabulary, phrasing, and cultural expectations",
];

const academyFeatures = [
  "Weekly live classes with expert NZ-focused faculty",
  "Full recording library — rewatch any class, any time",
  "Track your application progress in-app",
  "Manage documents and get instant updates",
  "Direct line to your pathway advisor and support team",
];

const campuses = [
  {
    tag: "Flagship · Exam City",
    city: "Christchurch, New Zealand",
    desc: "Our flagship residential campus — accommodation, training lab, and classrooms in one place, in the same city as your OPC and examination.",
    address: "63 Wrights Road, Middleton, Christchurch",
    phone: "+64 22 000 0000",
    features: [
      "Residential 2-week & 3-week programs",
      "24×7 OSCE training lab on campus",
      "Premium heated accommodation with meals",
      "8 included transfers for OPC & exam days",
      "Capped at 20 nurses per session",
    ],
    big: true,
  },
  {
    tag: "North Island Centre",
    city: "Auckland, New Zealand",
    desc: "OSCE coaching for nurses already based in or around Auckland, with the option to join Christchurch for final exam preparation.",
    address: "30/167 Whitney Street, Blockhouse Bay, Auckland, 0600",
    phone: "+64 21 000 0000",
    features: [],
  },
  {
    tag: "India Centre",
    city: "Kerala, India",
    desc: "Begin at home — OET, IELTS/PTE, IQN preparation and OSCE foundations, including our exclusive 1-week offline program.",
    address: "Olivet, M.C. Road, Panavely, Kottarakkara, Kollam, Kerala 691532",
    phone: "+91 97700 00000",
    features: [],
  },
];

const journeySteps = [
  "Registration with Sinag",
  "CGFNS / TruMerit process",
  "IQN registration",
  "OSCE training — online + Christchurch",
  "Registration approval",
  "Career success in NZ & Australia",
];

const testimonials = [
  {
    quote:
      "I have passed the OSCE exam on my first attempt. I would like to sincerely thank the entire team for your support and guidance throughout the training sessions.",
    name: "Ephron",
    tag: "First attempt",
  },
  {
    quote:
      "With the excellent support and guidance from the training team, I successfully cleared my OSCE. I am truly grateful for their dedication and encouragement.",
    name: "Kiranjot Kaur",
    tag: "Passed OSCE",
  },
  {
    quote:
      "I passed my OSCE on my first attempt! Sincere gratitude to the trainers for constant support, guidance, and encouragement throughout this journey.",
    name: "Preethy Paul",
    tag: "First attempt",
  },
];

export default function Page() {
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
    <div ref={rootRef} className="course-page">
      <section className="course-hero">
        <div className="course-blob course-blob-a" />
        <div className="course-blob course-blob-b" />
        <div className="course-hero-inner">
          <span className="course-badge">NZ OSCE Training · Christchurch · Auckland · Kerala</span>
          <h1 className="course-hero-title">
            Train where the exam <span className="grad-text">actually happens</span>.
          </h1>
          <p className="course-hero-subtitle">
            The New Zealand OSCE takes place in Christchurch. Our residential campus
            prepares you with hands-on lab practice, individual correction, and full
            pastoral support — accommodation, meals, and exam-day transport included.
          </p>
          <div className="course-hero-actions">
            <Link href="/contact" className="course-btn course-btn-primary">
              Explore OSCE Training
            </Link>
            <Link href="/contact" className="course-btn course-btn-ghost">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <div className="course-float-wrap reveal">
        <div className="course-float-card">
          {heroStats.map((s) => (
            <div className="course-float-stat" key={s.label}>
              <span className="course-float-value">{s.value}</span>
              <span className="course-float-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="course-section">
        <div className="course-bento">
          <div className="course-span-5 reveal">
            <span className="course-eyebrow">What We Do</span>
            <h2 className="course-heading">
              One Pathway, <span className="grad-text-dark">One Trusted Partner</span>
            </h2>
          </div>
          <div className="course-span-7 reveal">
            <p className="course-lede" style={{ marginBottom: "1.1rem" }}>
              We guide internationally qualified nurses (IQNs) through every stage of
              the New Zealand OSCE — the final clinical assessment for registration
              with the Nursing Council of New Zealand. From your first document to exam
              day, we prepare you with hands-on lab practice, individual correction,
              and full pastoral support.
            </p>
            <p className="course-lede">
              Because the OSCE is held in Christchurch, our flagship residential campus
              is right there — so you train, complete your OPC, and sit the exam in the
              same city. Begin closer to home at our Kerala or Auckland centres, then
              join Christchurch for your final residential weeks.
            </p>
          </div>
        </div>
      </section>

      <section className="course-section course-section-tint">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Understand the Exam First</span>
          <h2 className="course-heading">What Is the New Zealand OSCE?</h2>
          <p className="course-lede">
            The OSCE verifies that you meet New Zealand&apos;s standards of nursing
            practice, clinical safety, and communication — 10 clinical scenario
            stations, each lasting 12 minutes, after an Orientation &amp; Preparation
            Course (OPC) at the approved centre.
          </p>
        </div>

        <div className="osce-rhythm reveal">
          <span className="osce-rhythm-caption">Anatomy of One OSCE Station</span>
          <div className="osce-rhythm-row">
            {stationRhythm.map((s) => (
              <div className="osce-rhythm-stat" key={s.label}>
                <span className="osce-rhythm-value">{s.value}</span>
                <span className="osce-rhythm-label">{s.label}</span>
              </div>
            ))}
          </div>
          <span className="osce-rhythm-note">
            repeated ×10 on exam day — our lab drills this exact rhythm
          </span>
        </div>

        <div className="osce-skills reveal">
          <h3 className="osce-skills-title">What the Stations Assess</h3>
          <div className="course-bento">
            {stationSkills.map((skill, i) => (
              <div className="osce-skill-item course-span-3" key={skill}>
                <span className="osce-skill-num">{i + 1}</span>
                {skill}
              </div>
            ))}
          </div>
        </div>

        <p className="osce-exam-footnote reveal">
          Want the official exam guidelines? Refer to the Nursing Council of New
          Zealand&apos;s OSCE handbook.{" "}
          <a href="https://www.nursingcouncil.org.nz/" target="_blank" rel="noopener noreferrer">
            Visit NZ Nursing Council →
          </a>
        </p>
      </section>

      <section className="course-section course-section-tight">
        <div className="course-warning reveal">
          <span className="course-warning-badge">⚠️ The OSCE format changes. Your training shouldn&apos;t lag behind it.</span>
          <p className="course-warning-text">
            Station scenarios and assessment criteria are updated by the Nursing
            Council over time. Our curriculum and mock stations are kept aligned with
            the current exam format by NZ-based trainers.
          </p>
          <Link href="/contact" className="course-btn course-btn-dark">
            Check Your Preparation
          </Link>
        </div>
      </section>

      <section className="course-section">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Why Train in Christchurch</span>
          <h2 className="course-heading">Every Advantage, in One City</h2>
        </div>
        <div className="course-bento">
          {whyChristchurch.map((item, i) => (
            <div
              className="course-card course-span-4 reveal"
              style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
              key={item.title}
            >
              <div className="course-icon-chip">{item.icon}</div>
              <h3 className="course-card-title">{item.title}</h3>
              <p className="course-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="course-section course-section-tint">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Residential Training · Christchurch</span>
          <h2 className="course-heading">Two Formats, Same Individual Attention</h2>
        </div>
        <div className="course-pricing-slab reveal">
          {plans.map((plan) => (
            <div
              className={`course-pricing-col${plan.featured ? " course-pricing-featured" : ""}`}
              key={plan.name}
            >
              {plan.featured && <span className="course-pill course-pricing-badge">Most Popular</span>}
              <h3 className="course-pricing-name">{plan.name}</h3>
              <p className="course-pricing-tagline">{plan.tagline}</p>
              <div className="course-pricing-price">{plan.price}</div>
              <div className="course-pricing-note">{plan.priceNote}</div>
              <ul className="course-pricing-features">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`course-btn ${plan.featured ? "course-btn-primary" : "course-btn-dark"}`}
                style={{ width: "100%", justifyContent: "center" }}
              >
                {plan.featured ? "Discuss This Program" : "Ask About This Track"}
              </Link>
            </div>
          ))}
        </div>
        <div className="course-note reveal">
          Prefer to train closer to home first? A 1-week offline OSCE program is
          available exclusively at our Kerala campus in Kottarakkara.{" "}
          <Link href="/contact">Ask About Kerala 1-Week</Link>
        </div>
      </section>

      <section className="course-section">
        <div className="course-bento">
          <div className="course-span-5 reveal">
            <span className="course-eyebrow">Add-On Course</span>
            <h2 className="course-heading">Therapeutic Communication for Nurses</h2>
            <p className="course-lede">
              Communication runs through every OSCE station — from explaining a
              procedure to reassuring a distressed patient. This course closes that gap
              alongside your OSCE program.
            </p>
            <Link href="/contact" className="course-btn course-btn-dark" style={{ marginTop: "1.5rem" }}>
              Add Communication Support
            </Link>
          </div>
          <div className="course-span-7 reveal">
            <ul className="osce-addon-list">
              {communicationTopics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="course-section course-section-tint">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Ongoing Preparation</span>
          <h2 className="course-heading">Weekly Live Classes. Every Recording, on Demand.</h2>
        </div>
        <ul className="osce-academy-list reveal">
          {academyFeatures.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div style={{ textAlign: "center", marginTop: "1.75rem" }} className="reveal">
          <Link href="/contact" className="course-btn course-btn-dark">
            Get App Access
          </Link>
        </div>
      </section>

      <section className="course-section">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Three Campuses, One Pathway</span>
          <h2 className="course-heading">Start Anywhere. Finish in Christchurch.</h2>
        </div>
        <div className="course-bento">
          {campuses.map((c, i) => (
            <div
              className={`course-card course-card-accent reveal ${c.big ? "course-span-12" : "course-span-6"}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
              key={c.city}
            >
              <span className="course-pill">{c.tag}</span>
              <h3 className="course-card-title" style={{ marginTop: "0.9rem", fontSize: "1.2rem" }}>{c.city}</h3>
              <p className="course-card-desc" style={{ marginBottom: "1rem" }}>{c.desc}</p>
              <p className="osce-campus-address">{c.address}</p>
              <p className="osce-campus-phone">{c.phone}</p>
              {c.features.length > 0 && (
                <ul className="osce-campus-features">
                  {c.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="course-section course-section-tint">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Your Registration Journey</span>
          <h2 className="course-heading">From Your First Document to Your First Shift</h2>
        </div>
        <div className="osce-journey reveal">
          {journeySteps.map((step, i) => (
            <div className="osce-journey-step" key={step}>
              <span className="osce-journey-num">{i + 1}</span>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="course-section">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Success Stories</span>
          <h2 className="course-heading">First Attempts. Real Nurses.</h2>
        </div>
        <div className="course-quote-row reveal">
          {testimonials.map((t) => (
            <div className="course-quote-card" key={t.name}>
              <span className="course-quote-mark">&rdquo;</span>
              <div className="course-quote-stars">★★★★★</div>
              <p className="course-quote-text">{t.quote}</p>
              <p className="course-quote-name">{t.name}</p>
              <span className="course-pill">{t.tag}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
