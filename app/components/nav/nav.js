"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import "./nav.css";

const courseLinks = [
  { href: "/courses/oet", label: "OET Training" },
  { href: "/courses/iqn", label: "IQN Training" },
  { href: "/courses/osce", label: "OSCE Training" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeAll = () => {
    setOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="nav" ref={headerRef}>
      <Link href="/" className="logo-group" onClick={closeAll}>
        <Image
          src="/sinag/logo-trimmed.png"
          alt="Sinag Nursing Institute"
          width={319}
          height={82}
          className="logo-img"
          priority
        />
      </Link>

      <button
        type="button"
        className={`nav-toggle${mobileOpen ? " nav-toggle-open" : ""}`}
        onClick={() => setMobileOpen((v) => !v)}
        aria-expanded={mobileOpen}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`nav-menu${mobileOpen ? " nav-menu-open" : ""}`}>
        <nav>
          <ul className="links">
            <li>
              <Link href="/" onClick={closeAll}>
                Home
              </Link>
            </li>
            <li className="nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-dropdown-trigger${open ? " nav-dropdown-trigger-open" : ""}`}
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
              >
                Courses
                <svg
                  className="nav-dropdown-chevron"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div className={`nav-dropdown-menu${open ? " nav-dropdown-menu-open" : ""}`}>
                {courseLinks.map((c) => (
                  <Link href={c.href} key={c.href} onClick={closeAll}>
                    {c.label}
                  </Link>
                ))}
              </div>
            </li>
            <li>
              <Link href="/about" onClick={closeAll}>
                About
              </Link>
            </li>
          </ul>
        </nav>
        <Link href="/contact" className="nav-cta" onClick={closeAll}>
          Contact Us
        </Link>
      </div>
    </header>
  );
}
