import Image from "next/image";
import Link from "next/link";
import "./jijo.css";

export const metadata = {
  title: "Jijo John — Founder & CEO | Sinag Nursing Institute",
};

const credentials = [
  { role: "Founder & CEO", org: "Mindtree Nursing Solutions" },
  { role: "OSCE Instructor", org: "For internationally qualified nurses" },
  { role: "BSc Nursing", org: "NTR University, India" },
];

const bio = [
  "Jijo John is a healthcare entrepreneur and clinical educator known for his leadership in nursing workforce development, healthcare quality and professional regulation. With more than 16 years of international clinical experience across India, the UAE and New Zealand, he brings a rare combination of frontline expertise, governance capability and a strong commitment to public safety.",
  "He holds a Bachelor of Science in Nursing from NTR University, India, and has practised extensively in critical care, surgical, orthopaedic, aged care and cardiac / catheterisation laboratory services. His senior nursing experience in the UAE — including Charge Nurse responsibilities — provided him with deep exposure to international quality standards and JCI-aligned clinical governance.",
  "Since relocating to New Zealand in 2020, Jijo has continued his clinical practice while founding Mindtree Nursing Solutions, where he serves as Founder and CEO. He is a recognised OSCE instructor, supporting internationally qualified nurses to meet New Zealand's clinical, communication and cultural safety standards. Through Mindtree, he leads strategic planning, staff development, financial management, clinical education, quality assurance and organisational growth — contributing to a safe and competent nursing workforce.",
];

export default function Page() {
  return (
    <div className="founder-page">
      <section className="founder-hero">
        <div className="founder-hero-photo">
          <Image
            src="/team/Jijo_John_CEO.webp"
            alt="Jijo John"
            fill
            sizes="(max-width: 800px) 100vw, 420px"
          />
        </div>
        <div className="founder-hero-info">
          <Link href="/about" className="founder-back-link">
            ← Back to Our Story
          </Link>
          <h1 className="founder-hero-name">Jijo John</h1>
          <p className="founder-hero-title">Founder &amp; CEO</p>
          <p className="founder-hero-tagline">
            Healthcare entrepreneur and clinical educator, known for his
            leadership in nursing workforce development, healthcare quality
            and professional regulation.
          </p>
        </div>
      </section>

      <section className="founder-credentials">
        <div className="founder-credentials-grid">
          {credentials.map((c) => (
            <div className="founder-credential-card" key={c.role}>
              <h3>{c.role}</h3>
              <p>{c.org}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="founder-bio">
        <div className="founder-bio-inner">
          {bio.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
