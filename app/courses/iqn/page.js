"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import "../courses.css";
import "./iqn.css";

const heroStats = [
  { value: "3,000+", label: "Questions" },
  { value: "Mock", label: "Exam Mode" },
  { value: "Review", label: "Rationales" },
];

const examParts = [
  {
    label: "Part A",
    title: "Medication Safety",
    questions: "12 questions",
    time: "30 minutes",
    desc: "Focuses on the safe administration of medications and fluids — calculations, checks, and safe practice in real clinical scenarios.",
  },
  {
    label: "Part B",
    title: "Knowledge of Nursing",
    questions: "108 questions",
    time: "135 minutes",
    desc: "Covers nursing care management, professional accountability, interprofessional healthcare, and interpersonal interactions aligned with NZ standards.",
  },
];

const appFeatures = [
  {
    icon: "🆕",
    title: "Latest asked questions",
    desc: "Our question bank is continuously updated with recently asked and recall-style questions, so you practise what actually appears in the exam.",
    big: true,
  },
  {
    icon: "🧪",
    title: "Exam-style mock tests",
    desc: "Timed mock tests mirror the real Pearson VUE format for Part A and Part B.",
  },
  {
    icon: "⏰",
    title: "Anytime, anywhere access",
    desc: "Everything syncs to your phone — your progress is always saved.",
  },
  {
    icon: "📖",
    title: "Answer rationales",
    desc: "Every question comes with a clear explanation, so you learn the reasoning behind each answer — not just the correct option.",
    big: true,
  },
];

const whyChoose = [
  {
    icon: "📱",
    title: "Dedicated mobile app",
    desc: "Latest questions and mock tests in your pocket.",
  },
  {
    icon: "👩‍🏫",
    title: "Access to instructors",
    desc: "Ask doubts directly and get guidance from trainers.",
  },
  {
    icon: "📚",
    title: "Study materials",
    desc: "Curated notes, revision guides, and topic summaries.",
  },
  {
    icon: "💻",
    title: "Live online classes",
    desc: "Full syllabus, with Q&A and revision classes.",
  },
  {
    icon: "🧪",
    title: "Full-length mock exams",
    desc: "Timed, exam-style mocks for Part A and Part B.",
  },
  {
    icon: "🗓️",
    title: "Flexible schedule",
    desc: "Recordings and materials available whenever you are.",
  },
  {
    icon: "🎯",
    title: "NZ-focused content",
    desc: "Aligned with New Zealand nursing standards.",
  },
  {
    icon: "🔁",
    title: "Continuous updates",
    desc: "Question bank refreshed to reflect the latest patterns.",
  },
];

const plans = [
  {
    name: "One-Month Program",
    tagline: "A focused, intensive sprint",
    price: "NZ$200",
    priceNote: "one-time · 1 month access",
    features: [
      "Full mobile app access — latest questions & mocks",
      "Exam-style mock tests for Part A & Part B",
      "Additional study materials & revision notes",
      "Access to instructors for doubt clearing",
      "Live online classes during your month",
    ],
    featured: false,
  },
  {
    name: "Unlimited Program",
    tagline: "Prepare at your own pace, no time pressure",
    price: "NZ$500",
    priceNote: "one-time · unlimited access",
    features: [
      "Everything in the One-Month Program",
      "Unlimited access to app, classes & materials",
      "Repeat mock tests as many times as you need",
      "Ongoing instructor support until your exam",
      "All future question bank updates included",
    ],
    featured: true,
  },
];

const testimonials = [
  {
    quote:
      "The mobile app changed everything for me. I was working full shifts in Dubai and had no time for long study sessions. By exam day, the format felt completely familiar.",
    name: "Anju Thomas",
    tag: "Passed on first attempt",
  },
  {
    quote:
      "What helped most was the recently asked questions. Several questions in my actual exam felt very close to what I had already practised on the app.",
    name: "Maricel Reyes",
    tag: "Now practising in NZ",
  },
  {
    quote:
      "I took the Unlimited plan because I wasn't sure of my exam date. No pressure, no expiry — I walked into Pearson VUE confident. Worth every dollar.",
    name: "Sanduni Fernando",
    tag: "Unlimited program",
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
          <span className="course-badge">Online IQN Theory Exam Training</span>
          <h1 className="course-hero-title">
            Pass the NZ IQN exam, <span className="grad-text">one shift break at a time</span>.
          </h1>
          <p className="course-hero-subtitle">
            We prepare internationally qualified nurses for the New Zealand IQN Theory
            Exam with expert-led online classes, rich study materials, and a dedicated
            mobile app packed with recently asked questions and exam-style mock tests.
          </p>
          <div className="course-hero-actions">
            <Link href="/contact" className="course-btn course-btn-primary">
              Start Free Trial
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
              Built for <span className="grad-text-dark">Working Nurses</span>, Not Quiet Study Hours
            </h2>
          </div>
          <div className="course-span-7 reveal">
            <p className="course-lede" style={{ marginBottom: "1.1rem" }}>
              We prepare internationally qualified nurses (IQNs) for the New Zealand
              IQN Theory Exam — a computer-based test taken at Pearson VUE centres
              worldwide. Our fully online program combines expert-led live classes,
              curated study materials, and a dedicated mobile app.
            </p>
            <p className="course-lede">
              Nurses rarely get long, quiet study hours. That&apos;s why every part of
              our program is designed to fit real life — open the app during a break,
              join a live class on your day off, and turn spare minutes into steady
              progress toward a first-attempt pass.
            </p>
          </div>
        </div>
      </section>

      <section className="course-section course-section-tint">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Know Your Exam</span>
          <h2 className="course-heading">What Is the IQN Theory Exam?</h2>
          <p className="course-lede">
            120 multiple-choice questions, conducted at Pearson VUE test centres in
            India and around the world, assessing your nursing theory and its
            application in New Zealand practice.
          </p>
        </div>
        <div className="course-bento">
          {examParts.map((p, i) => (
            <div
              className="course-card course-card-dark course-card-lg course-span-6 reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
              key={p.label}
            >
              <span className="course-pill" style={{ background: "rgba(255,255,255,0.14)", color: "#fff" }}>
                {p.label}
              </span>
              <h3 className="course-card-title" style={{ marginTop: "1rem" }}>{p.title}</h3>
              <div className="iqn-part-meta">
                <span>📝 {p.questions}</span>
                <span>⏱ {p.time}</span>
              </div>
              <p className="course-card-desc">{p.desc}</p>
            </div>
          ))}
        </div>
        <div className="course-note reveal">
          Sitting the exam soon? Our structured program builds both knowledge and time
          management, so you walk in confident.
        </div>
      </section>

      <section className="course-section">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">What Makes Us Different</span>
          <h2 className="course-heading">A Mobile App That Studies When You Do</h2>
          <p className="course-lede">
            Open it during a break, on the bus, or between shifts, and turn ten free
            minutes into real progress.
          </p>
        </div>
        <div className="course-bento">
          {appFeatures.map((f, i) => (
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

      <section className="course-section course-section-tint">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Why Choose Sinag</span>
          <h2 className="course-heading">Everything You Need to Clear the IQN</h2>
        </div>
        <div className="course-bento">
          {whyChoose.map((item, i) => (
            <div
              className="course-card course-span-3 reveal"
              style={{ transitionDelay: `${(i % 4) * 0.08}s` }}
              key={item.title}
            >
              <div className="course-icon-chip">{item.icon}</div>
              <h3 className="course-card-title">{item.title}</h3>
              <p className="course-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="course-section">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Simple, Transparent Pricing</span>
          <h2 className="course-heading">Choose the Plan That Fits Your Timeline</h2>
          <p className="course-lede">
            Both plans include full access to the mobile app, study materials, and
            instructor support.
          </p>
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
                Choose {plan.featured ? "Unlimited" : "One-Month"}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="course-section course-section-tint">
        <div className="course-header-center reveal">
          <span className="course-eyebrow">Real Nurse Stories</span>
          <h2 className="course-heading">Nurses Who Cleared the IQN With Us</h2>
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
