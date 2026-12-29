"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";

const SECTIONS = [
  "About",
  "Education",
  "Experience",
  "Skills",
  "Certifications",
  "Projects",
  "Research",
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 40);
      // The current section is the last one whose top has passed the upper third.
      const line = window.innerHeight / 3;
      const current = [...document.querySelectorAll<HTMLElement>("main > section[id]")]
        .filter((section) => section.getBoundingClientRect().top <= line)
        .pop();
      setActive(current?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <motion.header layoutRoot className="nav" data-solid={scrolled || open}>
      <nav className="nav-bar" aria-label="Main">
        <a className="nav-brand" href="#top" onClick={() => setOpen(false)}>
          Tai Nguyen Phu
        </a>
        <ul id="nav-links" className="nav-links" data-open={open}>
          {SECTIONS.map((name) => {
            const id = name.toLowerCase();
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {active === id && (
                    <motion.i
                      className="nav-marker"
                      layoutId="nav-marker"
                      transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
                    />
                  )}
                  <span>{name}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
          Contact
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
    </motion.header>
  );
}
