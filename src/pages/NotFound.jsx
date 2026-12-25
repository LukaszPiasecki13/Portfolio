export default function NotFound() {
  return (
    <section className="hero hero-page" aria-labelledby="hero-title">
      <div className="wrap">
        <h1 id="hero-title">Page not found</h1>
        <p className="hero-lead">The address may have changed, or it was typed incorrectly.</p>
        <div className="actions">
          <a className="button button-light" href="/">
            Go to the home page
          </a>
          <a className="button button-outline" href="/#projects">
            See projects
          </a>
        </div>
      </div>
    </section>
  );
}
