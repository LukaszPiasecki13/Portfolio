import { navItems, profile } from "../data/profile.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          <strong>{profile.name}</strong>
          <br />
          {profile.jobTitle}
        </p>
        <nav aria-label="Footer">
          {navItems.map(({ label, href }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href="/projectapaulo">Volunteering</a>
        </nav>
        <nav aria-label="Profiles">
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
