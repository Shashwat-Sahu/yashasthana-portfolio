import { WORK_PROJECTS } from '../../data/portfolioData';

export function MyWorkContent() {
  return (
    <div className="win-work">
      <div className="win-work__list">
        {WORK_PROJECTS.map((project) => (
          <article key={project.title} className="win-work__card">
            <h3 className="win-work__title">{project.title}</h3>
            <p className="win-work__desc">{project.description}</p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="xp-btn xp-btn--link"
            >
              📂 View Case Study
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
