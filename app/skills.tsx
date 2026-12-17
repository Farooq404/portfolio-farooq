"use client";

import { useState } from "react";
import { Server } from "lucide-react";
import { ReactLogo, TailwindLogo, GitLogo, VercelLogo, MongoLogo, NodeLogo, NextLogo } from "./icons";
import { Reveal } from "./interactions";

const mernStack = [
  { name: "MongoDB", icon: MongoLogo, use: "Document storage", color: "#68dc89" },
  { name: "Express", icon: Server, use: "API routing", color: "#ebe6ff" },
  { name: "React", icon: ReactLogo, use: "User interfaces", color: "#75dfff" },
  { name: "Node.js", icon: NodeLogo, use: "Server runtime", color: "#a5d878" },
];

const skillsData = [
  ...mernStack,
  { name: "Next.js", icon: NextLogo, use: "Full-stack framework", color: "#fff" },
  { name: "Tailwind CSS", icon: TailwindLogo, use: "Responsive styling", color: "#62dcfa" },
  { name: "TypeScript", mark: "TS", use: "Static typing", color: "#85b8ff" },
  { name: "JavaScript", mark: "JS", use: "Application logic", color: "#ffe083" },
  { name: "Vercel", icon: VercelLogo, use: "Deployment", color: "#fff" },
  { name: "Git", icon: GitLogo, use: "Version control", color: "#ff907f" },
];

export function Skills() {
  const [mern, setMern] = useState(false);
  return (
    <>
      <div className="section-heading flex flex-wrap items-center justify-between gap-6">
        <h2>Core <span>technologies</span></h2>
        <div className="switch" role="group" aria-label="Filter skills">
          {["All tools", "MERN stack"].map((name, i) => (
            <button key={name} aria-pressed={mern === !!i} onClick={() => setMern(!!i)}>{name}</button>
          ))}
        </div>
      </div>
      <div className="skills" data-mern={mern}>
        {(mern ? mernStack : skillsData).map((skill, index) => (
          <Reveal key={skill.name} order={index % 5}>
            <div className="skill">
              {"icon" in skill
                ? <span aria-hidden="true" style={{color: skill.color}}><skill.icon/></span>
                : <span aria-hidden="true" className="language" style={{background: skill.color}}>{skill.mark}</span>}
              <h3>{skill.name}</h3>
              <p>{skill.use}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
