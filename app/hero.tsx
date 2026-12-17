"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, CodeXml, MapPin } from "lucide-react";
import Image from "next/image";
import portrait from "../public/images/farooq.png";
import { GithubIcon, LinkedinIcon, ReactLogo } from "./icons";
import { MagneticLink } from "./interactions";

import { github, linkedin } from "./links";

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit",
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const interval = setInterval(update, 10000);
    return () => clearInterval(interval);
  }, []);
  return <span className="clock">{time}</span>;
}

function Portrait() {
  return (
    <div className="portrait">
      {/* Match the existing illustration's 400 × 400 silhouette without altering its pixels. */}
      <svg width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="portrait-circle" clipPathUnits="objectBoundingBox">
            <circle cx=".5" cy=".5" r=".5"/>
            <rect x=".22" y="-.25" width=".56" height=".68"/>
          </clipPath>
          <clipPath id="silhouette" clipPathUnits="objectBoundingBox">
            <path transform="scale(.0025)" d="M0 344 Q9 324 19 322 Q90 277 122 261 L141 228 L148 225 L144 202 Q128 206 126 171 Q125 146 133 153 L128 146 L127 122 L124 128 L121 105 L119 109 Q118 88 135 70 L128 72 Q146 61 155 50 L177 41 Q194 30 216 30 L215 29 Q222 29 231 33 Q264 26 274 54 Q297 81 276 92 Q287 95 287 109 L284 107 L280 132 L278 140 Q278 198 264 225 L245 253 L252 269 Q304 291 310 300 Q333 325 334 376 L334 391 L336 400 H0Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="disc"/>
      <div className="crop">
        <Image src={portrait} alt="Illustrated portrait of Farooq" preload unoptimized/>
      </div>
    </div>
  );
}

function Orbit() {
  return (
    <div className="orbit" aria-hidden="true">
      <svg viewBox="0 0 560 540" fill="none">
        <defs>
          <linearGradient id="arc" x1="0" x2="1" y1="1" y2="0">
            <stop stopColor="#ffbd96"/><stop offset=".45" stopColor="#ffe0ca"/>
            <stop offset="1" stopColor="#b5a2ff"/>
          </linearGradient>
          <path id="star" d="M0 -21 Q1 -2 18 0 Q1 2 0 21 Q-1 2 -18 0 Q-1 -2 0 -21" />
        </defs>
        <circle cx="280" cy="282" r="238" stroke="#cebcff" strokeOpacity=".27" strokeDasharray="2 7" />
        <path d="M31 334 C-33 435 201 438 372 355 S565 216 538 178" stroke="url(#arc)" strokeWidth="1.5"/>
        <circle cx="83" cy="410" r="5" fill="#ffcfaf"/>
        <circle cx="484" cy="112" r="5" fill="#c4a9ff"/>
        <circle cx="107" cy="93" r="3" fill="#ffcbab"/>
        <use href="#star" transform="translate(53 223) scale(.72)" fill="#ffccac"/>
        <use href="#star" transform="translate(427 62) scale(.92)" fill="#d6c7ff"/>
        <use href="#star" transform="translate(451 42) scale(.38)" fill="#d6c7ff"/>
        <use href="#star" transform="translate(164 489) scale(.83)" fill="#cdb6ff"/>
      </svg>
      <span className="tile code"><CodeXml/></span>
      <span className="tile react"><ReactLogo/></span>
    </div>
  );
}

const spring = { stiffness: 115, damping: 20 };
export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const rotateX = useTransform(y, [-1, 1], [5, -5]);
  const rotateY = useTransform(x, [-1, 1], [-6, 6]);
  const driftX = useTransform(x, [-1, 1], [10, -10]);
  const driftY = useTransform(y, [-1, 1], [9, -9]);
  const lightX = useSpring(0, spring);
  const lightY = useSpring(0, spring);

  return (
    <section id="home" className="hero" aria-labelledby="title"
      onPointerMove={event => {
        if (!stage.current || event.pointerType !== "mouse" ||
            !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
        const box = stage.current.getBoundingClientRect();
        const dx = (event.clientX - box.left) / box.width - 0.5;
        const dy = (event.clientY - box.top) / box.height - 0.5;
        const proximity = Math.max(0, Math.min(1, 2 - Math.hypot(dx, dy) * 2));
        x.set(dx * 2 * proximity);
        y.set(dy * 2 * proximity);
        lightX.set(event.clientX - innerWidth / 2);
        lightY.set(event.clientY + scrollY);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      <motion.div aria-hidden="true" className="spot" style={{x: lightX, y: lightY}}/>
      <div className="wrap hero-content">
        <div className="intro">
          <p className="availability"><span/>Available for freelance work</p>
          <h1 id="title">Hi, I’m <span>Farooq<svg aria-hidden="true" viewBox="0 0 300 20" fill="none">
            <path d="M3 17Q111 -6 294 8Q194 7 118 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg></span>.</h1>
          <p className="role">MERN Stack Developer</p>
          <p className="summary">I build fast, responsive websites and AI-powered automations that save small businesses time.</p>
          <div className="flex items-center gap-3">
            <MagneticLink href="#projects">View projects <ArrowDown size={19}/></MagneticLink>
            <a href={github} className="social" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><GithubIcon/></a>
            <a href={linkedin} className="social" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><LinkedinIcon/></a>
          </div>
        </div>
        <div ref={stage} className="stage">
          <motion.svg aria-hidden="true" className="absolute inset-0" style={{x: driftX, y: driftY}} viewBox="0 0 560 540" fill="none">
            <path d="M31 334 Q53 298 125 254" stroke="#ffbd96" strokeWidth="1.5"/>
            <path d="M538 178 Q514 144 410 167" stroke="#b5a2ff" strokeWidth="1.5"/>
          </motion.svg>
          <motion.div className="absolute inset-0" style={{rotateX, rotateY}}><Portrait/></motion.div>
          <motion.div className="absolute inset-0 pointer-events-none" style={{x: driftX, y: driftY}}><Orbit/></motion.div>
        </div>
        <div className="hero-bottom">
          <a href="#projects"><ArrowDown size={16}/>Scroll to explore</a>
          <span className="rule"/>
          <div className="flex items-center gap-2"><MapPin size={16}/>Kurnool, India <LocalTime/></div>
        </div>
      </div>
    </section>
  );
}
