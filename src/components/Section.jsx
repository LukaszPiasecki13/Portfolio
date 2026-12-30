// Label on the left, content on the right, so section headings can be scanned in one column.
export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap section-grid">
        <div className="section-label">
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </div>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
