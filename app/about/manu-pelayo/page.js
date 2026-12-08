import Image from "next/image";
import Link from "next/link";
import "./manu.css";

export const metadata = {
  title: "Manu Pelayo — Co-Founder & Managing Director | Sinag Nursing Institute",
};

const credentials = [
  { role: "Co-Founder & Managing Director", org: "Sinag Nursing Institute" },
  { role: "Principal Clinical Advisor", org: "Health New Zealand" },
  { role: "Former Deputy Chair", org: "Nursing Council of New Zealand" },
];

const bio = [
  "Manu Pelayo is an accomplished nursing leader, clinical advisor and researcher whose career spans frontline clinical practice, senior healthcare leadership, national professional governance and research.",
  "Originally trained as a nurse in the Philippines, Manu moved to Aotearoa New Zealand in 2009, building a career across acute healthcare, clinical management and national leadership roles.",
  "Manu's professional journey reflects the very pathway that Sinag Nursing Institute seeks to support. Originally trained in the Philippines, he navigated the transition into nursing practice in Aotearoa New Zealand before progressing through senior clinical leadership to national professional governance. As a former Deputy Chair of the Nursing Council of New Zealand, he contributed to the governance and regulation of the profession whose standards he once navigated as an internationally qualified nurse. He is also a Fellow of the College of Nurses Aotearoa, reflecting his professional standing within New Zealand nursing.",
  "Alongside his professional leadership responsibilities, Manu is undertaking doctoral research at Victoria University of Wellington, reflecting his commitment to advancing nursing knowledge and evidence-informed healthcare practice.",
  "His commitment is to ensure that internationally qualified nurses have access to credible guidance, rigorous professional education and practical preparation for the realities of nursing in Aotearoa New Zealand.",
];

export default function Page() {
  return (
    <div className="founder-page">
      <section className="founder-hero">
        <div className="founder-hero-photo">
          <Image
            src="/team/manu.jpg"
            alt="Manu Pelayo"
            fill
            sizes="(max-width: 800px) 100vw, 420px"
          />
        </div>
        <div className="founder-hero-info">
          <Link href="/about" className="founder-back-link">
            ← Back to Our Story
          </Link>
          <h1 className="founder-hero-name">
            Manu Pelayo, RN, MNurs, DHlth(C), FCNA (NZ)
          </h1>
          <p className="founder-hero-title">Co-Founder &amp; Managing Director</p>
          <p className="founder-hero-tagline">
            Principal Clinical Advisor | Former Deputy Chair, Nursing Council
            of New Zealand | Doctoral Researcher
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
