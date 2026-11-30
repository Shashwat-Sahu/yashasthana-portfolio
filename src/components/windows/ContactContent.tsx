import { CONTACT_METHODS } from '../../data/portfolioData';

export function ContactContent() {
  return (
    <div className="win-contact">
      <div className="win-contact__banner">
        Let&apos;s connect! I&apos;m open to new opportunities and
        <br />
        collaborations.
      </div>

      <div className="win-contact__body">
        <div className="win-contact__rows">
          {CONTACT_METHODS.map((method) => (
            <div key={method.label} className="win-contact__row">
              <span className="win-contact__icon" aria-hidden="true">
                {method.icon}
              </span>
              <span className="win-contact__label">{method.label}</span>
              <a
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="win-contact__link"
              >
                {method.display}
              </a>
            </div>
          ))}
        </div>

        <a
          href="mailto:yashasthana10@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="xp-btn win-contact__cta"
        >
          📨 Send Email
        </a>
      </div>
    </div>
  );
}
