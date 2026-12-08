"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import "../courses.css";
import "./oet.css";

const heroStats = [
  { value: "4", label: "Live Modules" },
  { value: "1:1", label: "Correction" },
  { value: "B+", label: "Target Grade" },
  { value: "24/7", label: "Any Time Zone" },
];

const features = [
  {
    icon: "🎙️",
    title: "Live interactive classes — all four modules",
    desc: "Listening, Reading, Writing and Speaking taught live by trainers, not pre-recorded videos.",
    big: true,
  },
  {
    icon: "✍️",
    title: "One-on-one correction",
    desc: "Personal speaking role-plays and line-by-line writing correction with your trainer.",
  },
  {
    icon: "⏱️",
    title: "Slots throughout the day",
    desc: "Fits night duty in India, Gulf timings, UK shifts — pick the slot for your time zone.",
  },
  {
    icon: "🎧",
    title: "Recordings, materials & mock tests",
    desc: "Recorded sessions to revisit anytime, digital study materials, and timed mock tests with detailed review.",
    big: true,
  },
];

const whyChoose = [
  {
    icon: "🩺",
    title: "Nursing-specific English",
    desc: "Referral letters, handovers and patient conversations — exactly what OET tests nurses on.",
  },
  {
    icon: "🎯",
    title: "One-on-one correction",
    desc: "Every writing task and speaking role-play reviewed individually, with specific feedback — not generic group comments.",
  },
  {
    icon: "📝",
    title: "Mock tests on the real pattern",
    desc: "Timed mocks simulating exam conditions, followed by a detailed review so you know exactly where marks were lost.",
  },
  {
    icon: "🌏",
    title: "Works in any time zone",
    desc: "Class slots throughout the day plus recordings — your preparation never pauses for a shift change.",
  },
  {
    icon: "💬",
    title: "Grammar, from the ground up",
    desc: "Foundation grammar sessions first, then OET-specific structures used in referral and discharge letters.",
  },
  {
    icon: "🧭",
    title: "End-to-end exam support",
    desc: "Help choosing paper-based vs computer-based OET, booking your slot, and verifying your results.",
  },
];

const modules = [
  {
    letter: "L",
    title: "Listening",
    time: "~40 min",
    desc: "Consultations, workplace extracts and healthcare presentations — 42 questions.",
  },
  {
    letter: "R",
    title: "Reading",
    time: "60 min",
    desc: "Fast information-finding plus careful reading of healthcare texts — 42 questions.",
  },
  {
    letter: "W",
    title: "Writing",
    time: "45 min",
    desc: "One referral or discharge letter written from case notes, around 180–200 words.",
  },
  {
    letter: "S",
    title: "Speaking",
    time: "~20 min",
    desc: "Two nurse–patient role-plays based on typical workplace scenarios.",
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
          <span className="course-badge">Online OET Training for Nurses · Worldwide</span>
          <h1 className="course-hero-title">
            Online OET coaching, built for <span className="grad-text">wherever you work</span>.
          </h1>
          <p className="course-hero-subtitle">
            Live classes with one-on-one speaking and writing correction, mock tests on
            the current exam pattern, and class slots throughout the day — so you can
            train around any shift, in any time zone.
          </p>
          <div className="course-hero-actions">
            <Link href="/contact" className="course-btn course-btn-primary">
              Book a Free Demo Class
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
            <span className="course-eyebrow">About the Programme</span>
            <h2 className="course-heading">
              Live Coaching, Built Around <span className="grad-text-dark">Nursing Schedules</span>
            </h2>
          </div>
          <div className="course-span-7 reveal">
            <p className="course-lede" style={{ marginBottom: "1.1rem" }}>
              The Occupational English Test is the English exam designed specifically
              for healthcare professionals, and we prepare nurses for it entirely
              online. Everything you need to reach your target grade happens live —
              expert-led classes across all four modules, one-on-one correction, and
              mock tests built on the current exam pattern.
            </p>
            <p className="course-lede">
              Because classes run in slots throughout the day, you can train around
              night duty in India, Gulf timings, or UK shifts — and revisit any session
              through recordings. Prefer classroom learning? We also run an offline
              centre in Kerala, with the same trainers, programme, and materials.
            </p>
          </div>
        </div>
      </section>

      <section className="course-section course-section-tint">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Online OET Training</span>
          <h2 className="course-heading">Train Live, from Anywhere</h2>
          <p className="course-lede">
            Everything you need to reach your target grade happens live, online — no
            matter which country or shift you&apos;re working in.
          </p>
        </div>
        <div className="course-bento">
          {features.map((f, i) => (
            <div
              className={`course-card course-card-accent reveal ${f.big ? "course-span-7 course-card-lg" : "course-span-5"}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
              key={f.title}
            >
              <div className="course-icon-chip">{f.icon}</div>
              <h3 className="course-card-title">{f.title}</h3>
              <p className="course-card-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="course-section">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Why Nurses Choose Sinag</span>
          <h2 className="course-heading">Built Around Nursing Schedules and Nursing English</h2>
        </div>
        <div className="course-bento">
          {whyChoose.map((item, i) => (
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
          <span className="course-eyebrow">Know the Exam</span>
          <h2 className="course-heading">The OET, in Brief</h2>
          <p className="course-lede">
            Accepted for nursing registration in the UK, Ireland, Australia, New
            Zealand, the USA and more — and it tests English the way nurses actually
            use it.
          </p>
        </div>
        <div className="oet-stepper reveal">
          {modules.map((m) => (
            <div className="oet-step" key={m.title}>
              <div className="oet-step-node">{m.letter}</div>
              <h3 className="oet-step-title">
                {m.title} <span>— {m.time}</span>
              </h3>
              <p className="oet-step-desc">{m.desc}</p>
            </div>
          ))}
        </div>
        <div className="course-note reveal">
          Planning to register in New Zealand? The Nursing Council of New Zealand
          generally requires OET Grade B (350+) in all four sub-tests. Requirements can
          change and vary by regulator — our counsellors will help you confirm the
          current criteria for your destination country.
        </div>
      </section>
    </div>
  );
}
