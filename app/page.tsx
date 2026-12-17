import { ArrowUp, ArrowUpRight, CodeXml, Phone, Rocket, Search } from "lucide-react";
import Image from "next/image";
import { Hero } from "./hero";
import { Header, MagneticLink, Reveal } from "./interactions";
import { LinkedinIcon } from "./icons";
import { projects } from "./projects";
import { Skills } from "./skills";
import { linkedin } from "./links";

const steps = [
  { title: "Analyze", icon: Search, body: "I study what works for similar local businesses and map out the steps a visitor takes to book, buy or get in touch." },
  { title: "Rebuild", icon: CodeXml, body: "I adapt those patterns to your business and build responsive pages with Next.js and Tailwind CSS." },
  { title: "Polish & launch", icon: Rocket, body: "I refine the interactions, optimize the pages for search engines and deploy the site to Vercel." },
];

function ProjectCard({project}: {project: typeof projects[number]}) {
  const host = new URL(project.website).hostname;
  return (
    <article className="project">
      <a href={project.website} target="_blank" rel="noopener noreferrer">
        <div className="preview">
          <Image src={project.preview} alt="" sizes="(max-width: 740px) 92vw, (max-width: 1250px) 45vw, 580px"/>
        </div>
        <div className="project-content">
          <div className="eyebrow">{project.category}</div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <div className="tags">
            {project.stack.map(technology => <span key={technology}>{technology}</span>)}
          </div>
          <div className="address"><span className="sr-only">Visit </span>{host} <ArrowUpRight size={18}/></div>
        </div>
      </a>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <section id="projects" className="panel wrap">
          <Reveal className="section-heading">
            <h2>Featured <span>projects</span></h2>
            <p>Selected work across local businesses, smart technology and education.</p>
          </Reveal>
          <div className="projects">
            {projects.map((project, index) => (
              <Reveal key={project.website} order={index % 2}>
                <ProjectCard project={project}/>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="skills" className="panel wrap">
          <Skills/>
        </section>
        <section id="about" className="panel wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="about-copy">
            <div className="eyebrow">About me</div>
            <h2>Beyond templates.<br/><span>Built for speed.</span></h2>
            <p>I’m Farooq, a freelance web developer based in Kurnool, Andhra Pradesh, India. I build websites for local businesses.</p>
            <p>A parent looking for admissions information and a customer booking a private theatre need different things. I start with that task, cut out unnecessary steps and keep the site fast on mobile.</p>
          </Reveal>
          <Reveal order={1} className="editor" >
            <div><i/><i/><i/>portfolio.js</div>
            <pre><code><b>const</b> developer = <em>&quot;Farooq&quot;</em>{'\n'}<b>const</b> location = <em>&quot;Kurnool, IN&quot;</em>{'\n\n'}<b>function</b> <span>buildWebsite</span>() {'{\n'}  analyzeCompetitors(){'\n'}  removeLegacyBloat(){'\n'}  <b>return</b> nextJsApp.deploy(){'\n}'}</code></pre>
          </Reveal>
        </section>
        <section id="process" className="panel wrap">
          <Reveal className="section-heading"><h2>How I <span>work</span></h2></Reveal>
          <div className="grid gap-10 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} order={index} className="step">
                <div className="flex items-center gap-5"><step.icon/><span className="rule"/>0{index+1}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="contact" className="panel text-center">
          <Reveal className="wrap">
            <h2>Let’s <span>talk.</span></h2>
            <p>Have a project in mind or a role you’d like to discuss?</p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <MagneticLink href="https://wa.me/916303256665"><Phone size={18}/> Chat on WhatsApp</MagneticLink>
              <a className="action talk" href={linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="size-5"/>Connect on LinkedIn</a>
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="wrap flex items-center justify-between gap-4">
        <span>© {new Date().getFullYear()} Farooq. Built with Next.js &amp; Tailwind.</span>
        <a href="#home" aria-label="Back to top" className="social"><ArrowUp size={18}/></a>
      </footer>
    </>
  );
}
