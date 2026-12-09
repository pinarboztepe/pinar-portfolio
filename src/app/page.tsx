import Image from "next/image";
import AwakeningHero from "../components/AwakeningHero";
import ProjectFolio from "../components/ProjectFolio";
import folio from "../components/ProjectFolio.module.css";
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
    name: "NACRE",
    stack: "JavaScript · Canvas",
    description: "A scroll-driven jewellery concept that takes you underwater, from discovering a pearl to revealing the finished necklace.",
    href: "https://nacre.pinarboztepe.com/",
    label: "View live demo",
    image: {
      src: "/images/nacre-pearl.webp",
      alt: "An open oyster with a pearl on a sea-green ocean floor",
      className: folio.nacre,
      width: 768,
      height: 432,
    },
  },
  {
    name: "VANTA / 01",
    stack: "Next.js · React Three Fiber · GSAP",
    description: "I built an interactive 3D helmet configurator with a scroll-driven explainer, finish and size controls, and a demo shopping bag.",
    href: "https://vanta.pinarboztepe.com/",
    label: "View live demo",
    image: {
      src: "/images/vanta-obsidian.webp",
      alt: "VANTA / 01 concept helmet with a dark visor",
      className: folio.vanta,
      width: 703,
      height: 480,
    },
  },
  {
    name: "Spin Studio",
    stack: "Next.js · TypeScript · PostgreSQL",
    description: "I built a platform for creating prize wheels, scratch cards and promotional campaigns, from the frontend through to the database.",
    href: "https://spin-studio.weez.boo/",
    label: "Visit Spin Studio",
    image: {
      src: "/images/spin-studio-wheel.webp",
      alt: "Spin Studio prize wheel with six segments",
      className: folio.spin,
      width: 826,
      height: 802,
    },
  },
  {
    name: "Ad Studio",
    stack: "Next.js · Tailwind CSS · Gemini",
    description: "I built a drag-and-drop campaign builder with AI-generated copy, image and video workflows, and a real-time analytics dashboard.",
    href: "https://coff.ai/",
    label: "Visit Coff AI",
    showWorkflow: true,
  },
  {
    name: "Vempo",
    stack: "HTML · CSS · JavaScript",
    description: "A collaborative project that turns uploaded music into moving shapes. Users can customise the visuals and watch them respond to their tracks.",
    href: "https://github.com/pinarboztepe/Vempo",
    label: "View source on GitHub",
    image: {
      src: "/images/vempo.png",
      alt: "The Vempo music visualisation interface",
      className: folio.vempo,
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
            <div className={styles.container}>
              <h2 id="work-title">Selected Work</h2>
              <ProjectFolio count={projects.length}>
                {projects.map((project) => (
                  <article className={folio.card} key={project.name}>
                    {project.showWorkflow && (
                      <div className={folio.visual}>
                        <figure className={styles.workflow}>
                          <figcaption>Campaign workflow</figcaption>
                          <div className={styles.workflowFlow}>
                            <span className={styles.brief}>Campaign brief</span>
                            <span className={styles.connector} aria-hidden="true" />
                            <div className={styles.formats} aria-label="Output formats">
                              <span><i aria-hidden="true" />Landscape</span>
                              <span><i aria-hidden="true" />Square</span>
                              <span><i aria-hidden="true" />Portrait</span>
                            </div>
                          </div>
                        </figure>
                      </div>
                    )}
                    {project.image && (
                      <div className={folio.visual}>
                        <Image {...project.image} alt={project.image.alt} sizes="(max-width: 570px) 45vw, (max-width: 900px) 30vw, 18vw" />
                      </div>
                    )}
                    <h3>{project.name}</h3>
                    <p className={folio.stack}>{project.stack}</p>
                    <p>{project.description}</p>
                    <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={project.label + " for " + project.name + " (opens in a new tab)"}>
                      {project.label} <span aria-hidden="true">↗</span>
                    </a>
                  </article>
                ))}
              </ProjectFolio>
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
