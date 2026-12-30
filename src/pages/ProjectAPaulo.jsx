import Section from "../components/Section.jsx";

const activities = [
  {
    title: "Individual support",
    text: "Home visits, help with daily chores, shopping and collecting medication.",
  },
  {
    title: "Culture and company",
    text: "Outings, social gatherings and events that ease isolation and build a community.",
  },
  {
    title: "Practical help",
    text: "Home renovations, cleaning and easier access to rehabilitation services.",
  },
];

function Photo({ name, height, alt }) {
  return (
    <figure className="figure">
      <img src={`/images/${name}.webp`} width={1080} height={height} alt={alt} loading="lazy" />
    </figure>
  );
}

export default function ProjectAPaulo() {
  return (
    <>
      <section className="hero hero-page" aria-labelledby="hero-title">
        <div className="wrap">
          <a className="back-link" href="/">
            Home
          </a>
          <h1 id="hero-title">Projekt a Paulo</h1>
          <p className="hero-lead">
            A volunteer initiative that supports lonely and elderly people. I coordinate a group of
            its volunteers.
          </p>
          <div className="actions">
            <a
              className="button button-light"
              href="https://www.instagram.com/projekt_a_paulo/"
            >
              Instagram
            </a>
            <a className="button button-outline" href="https://www.facebook.com/ProjektaPaulo/">
              Facebook
            </a>
          </div>
        </div>
      </section>

      <Section id="who" title="Who we are">
        <div className="large-text">
          <p>
            Projekt a Paulo was founded by people of different ages with one goal: to give elderly
            and lonely people real, everyday support. The community works in smaller groups, each
            focused on a different kind of help.
          </p>
          <p>
            The people we visit face loneliness, limited mobility, chronic illness and financial
            difficulties. We want them to live their days fully, not only count them.
          </p>
        </div>
        <Photo
          name="a-paulo-event"
          height={720}
          alt="Seniors and volunteers talking at tables during an outdoor event"
        />
      </Section>

      <Section id="what" title="What we do">
        <dl className="skills">
          {activities.map(({ title, text }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <Photo
          name="a-paulo-volunteer"
          height={720}
          alt="Smiling volunteer carrying a cardboard box in a flat"
        />
      </Section>

      <Section id="why" title="Why">
        <div className="large-text">
          <p>
            The initiative is inspired by Saint Vincent de Paul and his commitment to serving the
            poor. In our historic district we met many people who were elderly, ill and alone.
          </p>
          <p>
            Shopping or fetching medication becomes hard with age, but loneliness is often the
            hardest part.
          </p>
        </div>
        <Photo
          name="a-paulo-community"
          height={719}
          alt="Large group photo of Projekt a Paulo volunteers and seniors"
        />
      </Section>

      <nav className="next-page" aria-label="More">
        <div className="wrap">
          <a href="/projects/a-paulo-app">The app we built for the organisation</a>
          <a href="/#contact">Contact me</a>
        </div>
      </nav>
    </>
  );
}
