"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./about.css";

const founders = [
  {
    name: "Jijo John",
    title: "Founder & CEO",
    photo: "/team/Jijo_John_CEO.webp",
    href: "/about/jojo-john",
  },
  {
    name: "Manu Pelayo",
    title: "Co-Founder & Managing Director",
    photo: "/team/manu.jpg",
    href: "/about/manu-pelayo",
  },
];

export default function Page() {
  const rootRef = useRef(null);
  const [photoErrors, setPhotoErrors] = useState({});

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
      <section className="about-hero">
        <h1 className="about-hero-title">Our Story</h1>
        <p className="about-hero-tagline">
          Built on experience. Guided by purpose. Committed to your journey.
        </p>
      </section>

      <section className="about-intro">
        <div className="about-intro-inner reveal">
          <p>
            Every nursing journey begins somewhere. For internationally
            qualified nurses, building a career in another country brings new
            opportunities, but also unfamiliar systems, professional
            expectations and challenges.
          </p>
          <p>
            Sinag Nursing Institute was established from a shared belief that
            internationally qualified nurses deserve more than assistance with
            registration and examinations. They deserve meaningful preparation
            and support for the professional journey that follows.
          </p>
          <p>
            Our co-founders, Manu Pelayo and Jijo John, bring complementary
            experience in nursing leadership, professional governance,
            education and international nurse development.
          </p>
          <p>
            Originally trained in the Philippines, Manu moved to Aotearoa New
            Zealand in 2009. His professional journey took him from
            navigating New Zealand nursing practice as an internationally
            qualified nurse to senior clinical leadership and national
            professional governance.
          </p>
          <p>
            As a former Deputy Chair of the Nursing Council of New Zealand,
            Manu contributed to the governance and regulation of the
            profession whose standards he once had to navigate himself. He is
            also a Fellow of the College of Nurses Aotearoa and currently
            serves as a Principal Clinical Advisor in Health New Zealand.
          </p>
          <p>
            Jijo, Founder and CEO of MindTree Nursing Solutions, brings the
            experience of establishing and leading a nursing education and
            professional-support business. Through MindTree, he has developed
            services supporting internationally qualified nurses with
            registration processes, examination preparation and professional
            development. Jijo was also a previous Board Member for the
            Nursing Council of New Zealand.
          </p>
        </div>
      </section>

      <section className="founders-section">
        <div className="founders-header reveal">
          <h2 className="founders-heading">Meet Our Founders</h2>
        </div>
        <div className="founders-grid">
          {founders.map((founder, i) => (
            <div
              className="founder-profile-card reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
              key={founder.href}
            >
              <div className="founder-photo">
                <span className="founder-photo-badge">
                  <span className="founder-photo-dot" />
                  PROFILE
                </span>
                <div className="founder-photo-placeholder">
                  {photoErrors[founder.href] ? (
                    <span className="founder-photo-initials">
                      {founder.name
                        .split(" ")
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")}
                    </span>
                  ) : (
                    <Image
                      src={founder.photo}
                      alt={founder.name}
                      fill
                      sizes="(max-width: 700px) 100vw, 340px"
                      onError={() =>
                        setPhotoErrors((prev) => ({
                          ...prev,
                          [founder.href]: true,
                        }))
                      }
                    />
                  )}
                </div>
              </div>
              <div className="founder-card-body">
                <h3 className="founder-profile-name">{founder.name}</h3>
                <p className="founder-profile-title">{founder.title}</p>
                <Link href={founder.href} className="founder-view-btn">
                  View Full Profile
                  <span className="founder-view-arrow">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-mission">
        <div className="about-mission-inner reveal">
          <p>
            Together, they recognised an opportunity to bring these
            experiences into a more comprehensive approach. Sinag builds on
            MindTree&apos;s established services while extending support
            beyond registration and examination preparation.
          </p>
          <p>
            Our programmes are designed to help nurses understand New
            Zealand&apos;s healthcare environment, prepare for employment,
            develop practice readiness and navigate the transition into
            their first nursing roles.
          </p>
          <p>
            We recognise that internationally qualified nurses already bring
            valuable clinical knowledge, skills and experience. Our role is
            not to teach them to become nurses again. It is to help them
            translate their existing expertise into the professional,
            clinical and cultural context of Aotearoa New Zealand.
          </p>
          <p>
            Through credible guidance, structured education, practical
            learning and individualised support, we aim to make that
            transition more informed, supported and meaningful.
          </p>
        </div>
      </section>

      <section className="about-meaning reveal">
        <p className="about-meaning-text">
          Sinag, meaning <span>ray of light</span> in Filipino, reflects our
          purpose: to provide clarity, direction and opportunity for nurses
          pursuing the next chapter of their professional journey.
        </p>
        <h2 className="about-meaning-name">Sinag Nursing Institute</h2>
        <p className="about-meaning-slogan">
          Enlightening your journey to success.
        </p>
      </section>
    </div>
  );
}
