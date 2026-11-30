import aboutPortrait from '../../assets/about-portrait.png';
import {
  ABOUT_CERTIFICATES,
  ABOUT_EDUCATION,
  ABOUT_SKILLS_ROWS,
} from '../../data/portfolioData';

export function AboutMeContent() {
  return (
    <div className="win-about">
      <div className="win-about__header">
        <div className="win-about__avatar-frame">
          <div className="win-about__avatar-box">
            <img
              src={aboutPortrait}
              alt="Yash Asthana"
              className="win-about__avatar"
              draggable={false}
            />
          </div>
        </div>
        <div className="win-about__identity">
          <h2 className="win-about__name">Yash Asthana</h2>
          <p className="win-about__role">Product Designer · UI UX Designer 👨‍💻</p>
        </div>
      </div>

      <hr className="win-about__divider" />

      <div className="win-about__sections">
        <div className="win-about__bio">
          <p>
            I am a Product Designer with{' '}
            <strong>4 years of experience</strong> designing digital products
            that are intuitive, purposeful and human-centered.
          </p>
          <p>
            My work focuses on UX Research, interaction design, and crafting
            digital experiences that bridge user needs with business goals.
          </p>
        </div>

        <div className="win-about__block">
          <h3 className="win-about__heading">Skills &amp; Expertise:</h3>
          <div className="win-about__skills">
            {ABOUT_SKILLS_ROWS.map((row, idx) => (
              <div
                key={idx}
                className={`win-about__skills-row ${
                  idx === 2 ? 'win-about__skills-row--compact' : ''
                }`}
              >
                {row.map((skill) => (
                  <span key={skill} className="win-about__tag">
                    {skill}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="win-about__block">
          <h3 className="win-about__heading">Education:</h3>
          <ul className="win-about__list win-about__list--edu">
            {ABOUT_EDUCATION.map((edu) => (
              <li key={edu.degree}>
                <div className="win-about__edu-item">
                  <span>{edu.degree}</span>
                  <span>{edu.school}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="win-about__block">
          <h3 className="win-about__heading">Certificates:</h3>
          <ul className="win-about__list">
            {ABOUT_CERTIFICATES.map((cert) => (
              <li key={cert.label}>
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="win-about__cert-link"
                  >
                    {cert.label}
                  </a>
                ) : (
                  <span>{cert.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
