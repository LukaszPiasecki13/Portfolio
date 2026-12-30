import ContactForm from "../components/ContactForm.jsx";
import Figure from "../components/Figure.jsx";
import Section from "../components/Section.jsx";
import {
  alsoWorkedWith,
  certificates,
  courses,
  education,
  experience,
  focusAreas,
  profile,
  projects,
  quickFacts,
  results,
  skills,
} from "../data/profile.js";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1 id="hero-title">
            <span className="hero-name">{profile.name}</span> {profile.headline}
          </h1>
          <p className="hero-lead">{profile.lead}</p>
          <div className="actions">
            <a className="button button-light" href={profile.cvUrl}>
              Download CV (PDF)
            </a>
            <a className="button button-outline" href="#contact">
              Contact me
            </a>
            <span className="text-links">
              <a href={profile.linkedin}>LinkedIn</a>
              <a href={profile.github}>GitHub</a>
            </span>
          </div>
        </div>
        <img
          className="hero-photo"
          src={profile.photoUrl}
          width={400}
          height={485}
          alt={`Portrait of ${profile.name}`}
          fetchPriority="high"
        />
        <dl className="quick-facts">
          {quickFacts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section className="results" aria-label="Selected results">
      <ul className="wrap">
        {results.map(({ value, label, href, linkLabel }) => (
          <li key={value}>
            <p className="result-value">{value}</p>
            <p>{label}</p>
            {href && <a href={href}>{linkLabel}</a>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Project({ project }) {
  const { title, role, summary, points, stack, caseStudy, code, note, image } = project;
  return (
    <article
      className={[
        "project",
        image && "project-featured",
        caseStudy && "project-linked",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {image && <Figure image={image} sizes="(max-width: 1100px) 92vw, 840px" />}
      <div className="project-text">
        <h3>{caseStudy ? <a href={caseStudy}>{title}</a> : title}</h3>
        <p className="project-role">{role}</p>
        <p>{summary}</p>
        <ul>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="stack">{stack.join(", ")}</p>
        {note && <p className="note">{note}</p>}
        {(caseStudy || code) && (
          <p className="project-links">
            {caseStudy && (
              <a
                className="button"
                href={caseStudy}
                aria-label={`Read the case study: ${title}`}
              >
                Read the case study
              </a>
            )}
            {code && (
              <a href={code} aria-label={`Code on GitHub: ${title}`}>
                Code on GitHub
              </a>
            )}
          </p>
        )}
      </div>
    </article>
  );
}

function Job({ job }) {
  return (
    <article className="job">
      <header>
        <h3>{job.company}</h3>
        <p className="job-period">{job.period}</p>
        {job.roles.map((role) => (
          <p key={role} className="job-role">
            {role}
          </p>
        ))}
      </header>
      <ul>
        {job.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

function Credentials({ title, items }) {
  return (
    <div className="credentials">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.title}>
            <span className="credential-title">
              {item.link ? <a href={item.link}>{item.title}</a> : item.title}
            </span>
            <span>{item.issuer}</span>
            <span>{item.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Results />

      <Section id="focus" title="What I do">
        <ul className="focus">
          {focusAreas.map(({ title, text, proof, href, linkLabel }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <p className="focus-proof">{proof}</p>
              <a href={href}>{linkLabel}</a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        {experience.map((job) => (
          <Job key={job.company} job={job} />
        ))}
      </Section>

      <Section
        id="projects"
        title="Projects"
        intro="Open a project to see the problem, the decisions and what each decision cost."
      >
        <div className="projects">
          {projects.map((project) => (
            <Project key={project.title} project={project} />
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills" intro="With the places where I used them.">
        <dl className="skills">
          {skills.map(({ area, items, usedIn }) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{items}</dd>
              <dd className="used-in">{usedIn}</dd>
            </div>
          ))}
        </dl>
        <p className="note">Also worked with: {alsoWorkedWith}.</p>
      </Section>

      <Section id="education" title="Education and certificates">
        <Credentials title="Education" items={education} />
        <Credentials title="Certificates" items={certificates} />
        <Credentials title="Courses" items={courses} />
      </Section>

      <Section id="volunteering" title="Outside work">
        <p className="large-text">
          I coordinate a group of volunteers at Projekt a Paulo. We support elderly people through
          home visits, renovations and shopping. The organisation is also the client of the{" "}
          <a href="/projects/a-paulo-app">A Paulo app</a>.
        </p>
        <p>
          <a href="/projectapaulo">About the initiative</a>
        </p>
      </Section>

      <Section
        id="contact"
        title="Contact"
        intro="Hiring for a role or looking for help with a project? Write to me."
      >
        <ul className="contact-links">
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <a href={profile.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={profile.github}>GitHub</a>
          </li>
        </ul>
        <ContactForm />
      </Section>
    </>
  );
}
