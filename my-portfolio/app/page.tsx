"use client"; // Needed because this page uses buttons, menus and popups

import { useEffect, useRef, useState } from "react";

/* ===== YOUR PROJECTS =====
   To add a project, copy one { ... } block, paste it below with a comma,
   and change the text. Leave image, designUrl, liveUrl or codeUrl as "" if you do not have one.
   Images: put the file in the "public" folder and write "/your-image.png".
   designUrl = link to a Figma design, liveUrl = link to a live website, codeUrl = link to GitHub. */
type Project = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  designUrl: string;
  liveUrl: string;
  codeUrl: string;
};

const projects: Project[] = [
  {
    title: "Fitness Notes App Design",
    description:
      "A mobile app design for planning workouts through the week. The screens cover a welcome page, registration and login, a weekday menu, daily workout plans with goals and exercises (like warm-ups, cardio, and strength rounds), and a tips page with a logout button. I made it in Figma to practice laying out screens and a simple user flow from sign-in to daily plans.",
    technologies: ["Figma", "Mobile app design", "UI design"],
    image: "/fitness-notes.png",
    designUrl:
      "https://www.figma.com/design/ANZp6RPXzG8aIpycVajvYi/GARCIA_UserBehavior?node-id=1-9",
    liveUrl: "",
    codeUrl: "",
  },
  {
    title: "Ghibli Website Design",
    description:
      "A desktop website design with a Studio Ghibli theme. It starts with a welcome and login screen (username, password, a Remember me option, and a Forgot Password link), then moves to a home page with a navigation bar (Home, Services, Contact, About), a full-width illustration, and a Log out button. I made it in Figma to practice layout, color, and navigation for a website.",
    technologies: ["Figma", "Website design", "UI design"],
    image: "/ghibli-website.png",
    designUrl:
      "https://www.figma.com/design/T54HC3o4z9O7OFoMxnpEGO/GARCIA?node-id=1-9&p=f",
    liveUrl: "",
    codeUrl: "",
  },
];

// Menu links. The "id" must match the id of a section below.
const navItems = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

/* A picture. If no image is set, a simple box is shown instead.
   If a picture does not appear, check that the file is in the "public" folder
   and that the name matches the "image" line of your project exactly. */
function Picture({
  src,
  alt,
  placeholder,
}: {
  src: string;
  alt: string;
  placeholder: string;
}) {
  if (!src) {
    return <div className="photo-placeholder">{placeholder}</div>;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} />;
}

/* A row of small tags such as "HTML" and "CSS" */
function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tag-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  /* ----- Dark / light mode ----- */
  // On load, read the theme that layout.tsx already applied
  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "dark" : "light");
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      // Saving is not available; the theme still works for this visit
    }
  }

  /* ----- Close the mobile menu with the Escape key ----- */
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  /* ----- Open the project popup when a project is selected ----- */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  /* ----- Scroll reveal: fade sections in once as they come into view ----- */
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#home">
        Skip to content
      </a>

      {/* ===== NAVIGATION ===== */}
      <header className="site-header">
        <nav className="nav container" aria-label="Main navigation">
          <a className="logo" href="#home">
            Elaine Garcia
          </a>

          {/* Hamburger button (visible on small screens only) */}
          <button
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul
            className={menuOpen ? "nav-links open" : "nav-links"}
            id="nav-links"
          >
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={"#" + item.id} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              {/* The button shows the mode you will switch TO */}
              <button
                className="theme-button"
                type="button"
                onClick={toggleTheme}
              >
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        {/* ===== HOME / HERO ===== */}
        <section className="hero container" id="home">
          <div className="hero-text">
            <h1>Elaine Margaret Garcia</h1>
            <p className="hero-role">Aspiring Web Developer</p>
            <p className="hero-intro">
              Hi! I am a BSIT Graduate from Davao City learning web development.
              I enjoy developing, design, and gaming.
            </p>
            <div className="button-row">
              <a className="button button-primary" href="#projects">
                View projects
              </a>
              <a className="button button-outline" href="#contact">
                Contact me
              </a>
            </div>
          </div>

          {/* Profile picture: the file is public/elaine.png */}
          <div className="hero-photo">
            <Picture
              src="/elaine.png"
              alt="Portrait of Elaine Margaret Garcia"
              placeholder="Add your photo as public/elaine.png"
            />
          </div>
        </section>

        {/* ===== PROJECTS ===== */}
        <section className="section container reveal" id="projects">
          <h2>Projects</h2>
          <p className="section-intro">
            A few things I have built while learning. Select an image to see
            more.
          </p>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                {/* The image is a button that opens the popup */}
                <button
                  type="button"
                  className="project-image-button"
                  aria-label={"Preview " + project.title}
                  onClick={() => setSelected(project)}
                >
                  <Picture
                    src={project.image}
                    alt=""
                    placeholder="Add a project image"
                  />
                  <span className="preview-label">Preview</span>
                </button>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <Tags items={project.technologies} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ===== SERVICES ===== */}
        <section className="section container reveal" id="services">
          <h2>Services</h2>
          <p className="section-intro">
            Small projects I can help with right now.
          </p>
          <div className="card-grid">
            <article className="card">
              <h3>Personal websites</h3>
              <p>
                Simple, clean portfolio or profile sites for students and
                individuals.
              </p>
            </article>
            <article className="card">
              <h3>Landing pages</h3>
              <p>
                One-page sites for a small business, event, or school project.
              </p>
            </article>
            <article className="card">
              <h3>Responsive layouts</h3>
              <p>Making pages look good on phones, tablets, and desktops.</p>
            </article>
            <article className="card">
              <h3>Website updates</h3>
              <p>
                Fixing layout issues and updating text or images on small sites.
              </p>
            </article>
          </div>
        </section>

        {/* ===== SKILLS ===== */}
        <section className="section container reveal" id="skills">
          <h2>Skills</h2>
          <p className="section-intro">
            What I use today, and what I am still learning.
          </p>
          <div className="card-grid">
            <article className="card">
              <h3>Languages</h3>
              <Tags items={["HTML5", "CSS3", "JavaScript"]} />
            </article>
            <article className="card">
              <h3>Tools</h3>
              <Tags
                items={[
                  "VS Code",
                  "Git & GitHub (basics)",
                  "Figma",
                  "Browser DevTools",
                ]}
              />
            </article>
            <article className="card">
              <h3>Technologies</h3>
              <Tags
                items={["Responsive design", "Flexbox & Grid", "UI design"]}
              />
            </article>
            <article className="card card-learning">
              <h3>Currently learning</h3>
              <Tags
                items={[
                  "JavaScript fundamentals",
                  "Accessibility basics",
                  "[Add what you are learning]",
                ]}
              />
            </article>
          </div>
        </section>

        {/* ===== ABOUT ===== */}
        <section className="section container reveal" id="about">
          <h2>About me</h2>
          <div className="about-grid">
            <p className="about-text">
              I am Elaine Margaret Garcia, a BSIT student at HCDC in Davao City.
              I like developing and design, and I also enjoy gaming.
            </p>
            <dl className="about-details">
              <dt>Education</dt>
              <dd>BSIT, HCDC, Davao City 2025</dd>
              <dt>Current studies</dt>
              <dd>
                Bachelor of Science in Information Technology (BSIT) at HCDC
              </dd>
              <dt>Interests</dt>
              <dd>Gaming, developing, and design</dd>
            </dl>
          </div>
        </section>

        {/* ===== RESUME =====
            The PDF file must be in the "public" folder and named resume.pdf */}
        <section className="section container reveal" id="resume">
          <h2>Resume</h2>
          <p className="section-intro">
            Download my resume as a PDF, or open it in a new tab to read it
            first.
          </p>
          <div className="button-row">
            <a
              className="button button-primary"
              href="/resume.pdf"
              download="Elaine-Garcia-Resume.pdf"
            >
              Download resume
            </a>
            <a
              className="button button-outline"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View resume
            </a>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section className="section container reveal" id="contact">
          <h2>Contact</h2>
          <p className="section-intro">
            Want to work together or just say hello? Reach out any time.
          </p>
          <div className="button-row">
            <a
              className="button button-primary"
              href="mailto:elainewhatdadamz@gmail.com"
            >
              Email me
            </a>
            <a
              className="button button-outline"
              href="https://github.com/nickgags17"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
          <ul className="contact-list">
            <li>
              Email:{" "}
              <a href="mailto:elainewhatdadamz@gmail.com">
                elainewhatdadamz@gmail.com
              </a>
            </li>
            {/* Phone is optional. Delete this item if you do not want to share it. */}
            <li>
              Phone: <a href="tel:09932893720">0993 289 3720</a>
            </li>
          </ul>
        </section>
      </main>

      {/* ===== PROJECT PREVIEW POPUP ===== */}
      <dialog
        className="project-dialog"
        ref={dialogRef}
        aria-labelledby="dialog-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          // Clicking the dark area outside the popup closes it
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        {selected && (
          <>
            <button
              className="dialog-close"
              type="button"
              aria-label="Close preview"
              onClick={() => dialogRef.current?.close()}
            >
              &times;
            </button>
            <div className="dialog-image">
              <Picture
                key={selected.title}
                src={selected.image}
                alt={selected.title + " preview"}
                placeholder="Add a project image"
              />
            </div>
            <div className="dialog-body">
              <h3 id="dialog-title">{selected.title}</h3>
              <p>{selected.description}</p>
              <Tags items={selected.technologies} />
              {/* Link buttons only appear if you filled in a link */}
              <div className="button-row">
                {selected.designUrl && (
                  <a
                    className="button button-primary"
                    href={selected.designUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Figma design
                  </a>
                )}
                {selected.liveUrl && (
                  <a
                    className="button button-primary"
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View live site
                  </a>
                )}
                {selected.codeUrl && (
                  <a
                    className="button button-outline"
                    href={selected.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View code
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
