"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const sections = ["Home", "Projects", "Skills", "About", "Process"];

export function Header() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = [...sections, "Contact"].map(name => document.getElementById(name.toLowerCase())!);
    let frame = 0;
    function update() {
      const index = targets.filter(el => el.getBoundingClientRect().top <= innerHeight * 0.36).length;
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(bottom ? "Contact" : sections[Math.max(index - 1, 0)] ?? "Contact");
      frame = 0;
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <header className="site-header"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <div className="wrap nav-bar">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <svg width="35" height="35" viewBox="0 0 36 36" aria-hidden="true">
            <path fill="#b9a2ff" d="M9 3h26l-2 7H15l-1.4 5H28l-2 7H12L9 33H1z"/>
            <circle cx="27" cy="29" r="4" fill="#ffb79d"/>
          </svg>
          Farooq
        </a>
        <button ref={toggle} type="button" className="menu-toggle" aria-controls="sections"
          aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav id="sections" aria-label="Main" data-open={open}>
          {sections.map(name => (
            <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setOpen(false)}
              aria-current={name === active ? "location" : undefined}>
              {name}
              {active === name && <motion.span className="indicator" layoutId="current" transition={{ duration: 0.28 }} />}
            </a>
          ))}
        </nav>
        <a href="#contact" className="action talk" onClick={() => setOpen(false)}
          aria-current={active === "Contact" ? "location" : undefined}>Let’s talk <ArrowUpRight size={18}/></a>
      </div>
    </header>
  );
}

export function Reveal({ children, order = 0, className = "" }: {
  children: ReactNode; order?: number; className?: string;
}) {
  return (
    <motion.div className={className} initial={false}
      viewport={{ once: true, amount: 0.08 }}
      onViewportEnter={entry => entry?.target.classList.add("revealed")}
      style={{ animationDelay: `${order * 65}ms` }}>
      {children}
    </motion.div>
  );
}

const spring = { stiffness: 230, damping: 23 };
export function MagneticLink({ href, children }: {href: string; children: ReactNode}) {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  return (
    <motion.a href={href} className="action primary" style={{x, y}}
      onPointerMove={event => {
        if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - box.left - box.width / 2) * 0.08);
        y.set((event.clientY - box.top - box.height / 2) * 0.15);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.a>
  );
}
