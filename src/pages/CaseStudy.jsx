import Figure from "../components/Figure.jsx";
import Section from "../components/Section.jsx";
import { caseStudies } from "../data/caseStudies.js";

function Flow({ flow }) {
  return (
    <div className="flow">
      <h3>{flow.title}</h3>
      <ol>
        {flow.steps.map(({ name, detail, gate }, index) => (
          <li key={index} className={gate ? "is-gate" : undefined}>
            <strong>{name}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ResultsTable({ results }) {
  const { title, intro, columns, rows, note } = results;
  return (
    <Section id="results" title={title}>
      <p className="large-text">{intro}</p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label={title}>
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([endpoint, ...values]) => (
              <tr key={endpoint}>
                <th scope="row">{endpoint}</th>
                {values.map((value) => (
                  <td key={value}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">{note}</p>
    </Section>
  );
}

export default function CaseStudy({ study }) {
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  return (
    <>
      <section className="hero hero-page" aria-labelledby="hero-title">
        <div className="wrap">
          <a className="back-link" href="/#projects">
            All projects
          </a>
          <h1 id="hero-title">{study.title}</h1>
          <p className="hero-lead">{study.summary}</p>
          {study.links.length > 0 && (
            <div className="actions">
              {study.links.map(({ label, href }, index) => (
                <a
                  key={href}
                  className={index === 0 ? "button button-light" : "button button-outline"}
                  href={href}
                >
                  {label}
                </a>
              ))}
            </div>
          )}
          <dl className="quick-facts">
            {study.facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section id="problem" title="The problem">
        <div className="large-text">
          {study.problem.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {study.image && (
          <Figure image={study.image} sizes="(max-width: 1000px) 92vw, 820px" lazy={false} />
        )}
      </Section>

      {study.built && (
        <Section id="built" title="What I built">
          <ul className="bullets">
            {study.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      )}

      {study.decisions && (
        <Section id="decisions" title="Decisions and their cost">
          {study.flow && <Flow flow={study.flow} />}
          <div className="decisions">
            {study.decisions.map(({ title, why, cost }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{why}</p>
                <p className="cost">
                  <strong>Cost:</strong> {cost}
                </p>
              </article>
            ))}
          </div>
        </Section>
      )}

      {study.results && <ResultsTable results={study.results} />}

      <Section id="quality" title="Quality">
        <ul className="bullets">
          {study.quality.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {study.closing && (
          <div className="closing">
            <h3>{study.closing.title}</h3>
            <p>{study.closing.text}</p>
          </div>
        )}
      </Section>

      <nav className="next-page" aria-label="More">
        <div className="wrap">
          <a href={`/projects/${next.slug}`}>Next: {next.title}</a>
          <a href="/#contact">Contact me</a>
        </div>
      </nav>
    </>
  );
}
