import {
  RESUME_PDF_URL,
  RESUME_PROFILE,
  RESUME_SPECIALIZATIONS,
} from '../../data/portfolioData';

export function ResumeContent() {
  return (
    <div className="win-resume">
      <section className="win-resume__section">
        <div className="xp-section-bar">👤 Profile</div>
        <div className="win-resume__profile-rows">
          {RESUME_PROFILE.map((row) => (
            <div key={row.label} className="win-resume__profile-row">
              <span className="win-resume__profile-label">{row.label}</span>
              <span className="win-resume__profile-value">{row.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="win-resume__section">
        <div className="xp-section-bar">🎯 Specializations</div>
        <div className="win-resume__list">
          {RESUME_SPECIALIZATIONS.map((item) => (
            <p key={item} className="win-resume__list-item">
              {item}
            </p>
          ))}
        </div>
      </section>

      <section className="win-resume__section">
        <div className="xp-section-bar">🛠️ Tools</div>
        <p className="win-resume__tools-text">
          Figma · Framer · Adobe XD · Illustrator
        </p>
      </section>

      <a
        href={RESUME_PDF_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="xp-green-btn"
      >
        📄 View Full Resume (.pdf)
      </a>
    </div>
  );
}
