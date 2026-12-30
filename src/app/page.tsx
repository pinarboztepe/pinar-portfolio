import ProjectDisclosure from "../components/ProjectDisclosure";
import Image from "next/image";
import AwakeningHero from "../components/AwakeningHero";
import styles from "./Portfolio.module.css";

const technologies = [
  ["JavaScript", "javascript"],
  ["TypeScript", "typescript"],
  ["Next.js", "nextdotjs"],
  ["React", "react"],
  ["Tailwind CSS", "tailwindcss"],
  ["Node.js", "nodedotjs"],
  ["PostgreSQL", "postgresql"],
  ["Docker", "docker"],
  ["OpenAI API", "openai"],
  ["Gemini", "googlegemini"],
  ["Git", "git"],
  ["Vercel", "vercel"],
];

const projects = [
  {
    name: "SYNTHBLOOD",
    kind: "Interactive cyberpunk narrative",
    stack: "HTML · CSS · JavaScript · Canvas",
    description: "I built a cinematic 2D detective experience set in London in 2091, with scroll-driven storytelling, character customisation, interactive investigations and multiple endings.",
    href: "https://synthblood.pinarboztepe.com/",
    label: "View live demo",
    sourceHref: "https://github.com/pinarboztepe/synthblood",
    image: {
      src: "/images/synthblood.jpg",
      alt: "NYX and Duman overlooking a neon-lit, rain-soaked futuristic London",
      width: 1440,
      height: 810,
    },
  },
  {
    name: "Inkspect",
    kind: "Interactive AI code review demo",
    stack: "RustJX · React · JavaScript",
    description: "I built a scroll-driven landing page where an animated detective catches a bug that rejects a zero balance. Scroll back to compare the original code with the fix.",
    href: "https://inkspect.pinarboztepe.com/",
    label: "View live demo",
    image: {
      src: "/images/inkspect.webp",
      alt: "Inkspector looking up at a JavaScript code snippet",
      width: 960,
      height: 540,
    },
  },
  {
    name: "NACRE",
    kind: "Scroll-driven jewellery story",
    stack: "JavaScript · Canvas",
    description: "A scroll-driven jewellery concept that takes you underwater, from discovering a pearl to revealing the finished necklace.",
    href: "https://nacre.pinarboztepe.com/",
    label: "View live demo",
    image: {
      src: "/images/nacre-pearl.webp",
      alt: "An open oyster with a pearl on a sea-green ocean floor",
      width: 768,
      height: 432,
    },
  },
  {
    name: "VANTA / 01",
    kind: "3D helmet configurator",
    stack: "Next.js · React Three Fiber · GSAP",
    description: "I built an interactive 3D helmet configurator with a scroll-driven explainer, finish and size controls, and a demo shopping bag.",
    href: "https://vanta.pinarboztepe.com/",
    label: "View live demo",
    image: {
      src: "/images/vanta-obsidian.webp",
      alt: "VANTA / 01 concept helmet with a dark visor",
      width: 703,
      height: 480,
    },
  },
  {
    name: "Spin Studio",
    kind: "Promotional games platform",
    stack: "Next.js · TypeScript · PostgreSQL",
    description: "I built a platform for creating prize wheels, scratch cards and promotional campaigns, from the frontend through to the database.",
    href: "https://spin-studio.weez.boo/",
    label: "Visit Spin Studio",
    image: {
      src: "/images/spin-studio-wheel.webp",
      alt: "Spin Studio prize wheel with six segments",
      width: 826,
      height: 802,
    },
  },
  {
    name: "Ad Studio",
    kind: "AI campaign builder",
    stack: "Next.js · Tailwind CSS · Gemini",
    description: "I built a drag-and-drop campaign builder with AI-generated copy, image and video workflows, and a real-time analytics dashboard.",
    href: "https://coff.ai/",
    label: "Visit Coff AI",
    showWorkflow: true,
  },
  {
    name: "Vempo",
    kind: "Music visualiser",
    stack: "HTML · CSS · JavaScript",
    description: "A collaborative project that turns uploaded music into moving shapes. Users can customise the visuals and watch them respond to their tracks.",
    href: "https://github.com/pinarboztepe/Vempo",
    label: "View source on GitHub",
    image: {
      src: "/images/vempo.png",
      alt: "The Vempo music visualisation interface",
      width: 3024,
      height: 1712,
    },
  },
];

export default function Home() {
  return (
    <>
      <main>
        <AwakeningHero>
          <section id="work" aria-labelledby="work-title" className={styles.work}>
            <div id="work-projects">
              <h2 id="work-title">Selected <span>Work</span></h2>
              {projects.map((project, index) => (
                <ProjectDisclosure key={project.name}>
                  <summary>
                    <small>{String(index + 1).padStart(2, "0")}</small>
                    <strong>{project.name}</strong>
                    <span>{project.kind}</span>
                    <em>{project.stack}</em>
                    <i aria-hidden="true" />
                  </summary>
                  <article aria-label={project.name}>
                    {project.showWorkflow && (
                      <aside>Campaign brief<br />↓<br />Landscape · Square · Portrait</aside>
                    )}
                    {project.image && (
                      <Image {...project.image} alt={project.image.alt} sizes="(max-width: 850px) 88vw, 460px" />
                    )}
                    <div>
                      <p>{project.description}</p>
                      <div className={styles.projectLinks}>
                        <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={project.label + " for " + project.name + " (opens in a new tab)"}>
                          {project.label}
                          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M3 13L13 3M3 3H13V13" />
                          </svg>
                        </a>
                        {project.sourceHref && (
                          <a href={project.sourceHref} target="_blank" rel="noopener noreferrer" aria-label={"View source on GitHub for " + project.name + " (opens in a new tab)"}>
                            View source on GitHub
                            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path d="M3 13L13 3M3 3H13V13" />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </ProjectDisclosure>
              ))}
            </div>
          </section>
        </AwakeningHero>

        <section id="about" aria-labelledby="about-title" className={styles.about}>
          <div className={styles.container}>
            <h2 id="about-title">About me</h2>
            <div>
              <p>I’m a software developer based in London. I love the moment when a rough idea starts to take shape on screen, whether it’s a tool that makes someone’s work easier or an interaction that makes them pause and play.</p>
              <p>Away from the keyboard, I’m usually behind a drum kit, painting, sculpting or playing sport. I notice rhythm everywhere, from a drum fill to the way a page moves as you scroll.</p>
            </div>
            <section className={styles.technologies} aria-labelledby="technologies-title">
              <h3 id="technologies-title">Tech I work with</h3>
              <ul>
                {technologies.map(([name, icon]) => (
                  <li key={icon}>
                    <Image src={`/icons/${icon}.svg`} alt="" width={27} height={27} unoptimized />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>
      </main>

      <footer id="contact" className={styles.contact} aria-labelledby="contact-title">
        <div className={styles.container}>
          <h2 id="contact-title">Get in touch</h2>
          <a className={styles.email} href="mailto:hello@pinarboztepe.com">hello@pinarboztepe.com</a>
          <nav aria-label="Contact and profile links">
            <a href="https://github.com/pinarboztepe">GitHub<span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/pinar-boztepe">LinkedIn<span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </footer>
    </>
  );
}
