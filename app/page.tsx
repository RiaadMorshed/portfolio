import {
  profile,
  highlights,
  skills,
  experience,
  projects,
  education,
  devtoUsername,
} from "@/content/profile";
import { getArticles } from "@/lib/devto";
import { asset } from "@/lib/asset";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default async function Home() {
  const articles = await getArticles(devtoUsername);

  return (
    <>
      <nav className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="nav-name">
            {profile.name}
          </a>
          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#writing">Writing</a>
            <a href="#skills">Skills</a>
            <a href={asset(profile.cv)} {...ext}>
              CV
            </a>
          </div>
        </div>
      </nav>

      <main className="wrap" id="top">
        <header className="hero">
          <img className="avatar" src={asset(profile.photo)} alt={profile.name} width={96} height={96} />
          <div>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <p className="muted">{profile.location}</p>
          </div>
        </header>

        <p className="summary">{profile.summary}</p>
        <p className="open">{profile.openTo}</p>

        <div className="actions">
          <a className="btn primary" href={asset(profile.cv)} download>
            Download CV
          </a>
          <a className="btn" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          {profile.links.map((l) => (
            <a key={l.label} className="btn" href={l.href} {...ext}>
              {l.label}
            </a>
          ))}
        </div>

        <ul className="highlights">
          {highlights.map((h) => (
            <li key={h.value}>
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </li>
          ))}
        </ul>

        <Section id="experience" title="Experience">
          {experience.map((job) => (
            <article key={job.company} className="item">
              <div className="item-head">
                <h3>
                  {job.role} · <span className="org">{job.company}</span>
                </h3>
                <span className="muted period">{job.period}</span>
              </div>
              <ul className="points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Tags items={job.stack} />
            </article>
          ))}
        </Section>

        <Section id="projects" title="Selected projects">
          {projects.map((p) => (
            <article key={p.slug} className="item">
              <div className="item-head">
                <h3>{p.title}</h3>
                {p.links.length > 0 && (
                  <span className="item-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} {...ext}>
                        {l.label} ↗
                      </a>
                    ))}
                  </span>
                )}
              </div>
              <p className="muted small">{p.context}</p>
              <p>{p.summary}</p>
              {p.points.length > 0 && (
                <ul className="points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
              {p.screenshots.length > 0 && (
                <div className="shots">
                  {p.screenshots.map((s) => (
                    <figure key={s.src}>
                      <a href={asset(s.src)} {...ext}>
                        <img src={asset(s.src)} alt={s.caption ?? p.title} loading="lazy" />
                      </a>
                      {s.caption && <figcaption>{s.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
              <Tags items={p.stack} />
            </article>
          ))}
        </Section>

        <Section id="writing" title="Technical writing">
          {articles.length > 0 ? (
            <ul className="posts">
              {articles.map((a) => (
                <li key={a.id}>
                  <a href={a.url} {...ext}>
                    {a.title}
                  </a>
                  <span className="muted small">
                    {new Date(a.published_at).toLocaleDateString("en-GB", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                    {" · "}
                    {a.reading_time_minutes} min read
                    {a.tag_list.length > 0 && ` · ${a.tag_list.map((t) => `#${t}`).join(" ")}`}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="small">
            <a href={`https://dev.to/${devtoUsername}`} {...ext}>
              All posts on dev.to ↗
            </a>
          </p>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <div className="item">
            <div className="item-head">
              <h3>
                {education.degree} · <span className="org">{education.school}</span>
              </h3>
              <span className="muted period">{education.period}</span>
            </div>
            <p className="muted small">{education.detail}</p>
            <ul className="points">
              {education.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </Section>
      </main>

      <footer className="wrap footer">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </footer>
    </>
  );
}
