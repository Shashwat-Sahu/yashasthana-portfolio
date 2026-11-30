import behanceLogo from '../../assets/behance-logo.png';
import { BEHANCE_URL } from '../../data/portfolioData';

export function InternetExplorerContent() {
  return (
    <div className="win-ie">
      <div className="win-ie__addressbar">
        <span className="win-ie__address-label">Address:</span>
        <div className="win-ie__address-input">
          <a
            href={BEHANCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="win-ie__address-link"
          >
            {BEHANCE_URL}
          </a>
        </div>
        <a
          href={BEHANCE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="xp-btn win-ie__go-btn"
        >
          Go
        </a>
      </div>

      <div className="win-ie__page">
        <div className="win-ie__content">
          <div className="win-ie__logo-wrap">
            <img
              src={behanceLogo}
              alt="Behance"
              width={36}
              height={36}
              className="win-ie__logo"
              draggable={false}
            />
          </div>
          <h2 className="win-ie__brand">Behance</h2>
          <p className="win-ie__tagline">
            Your one-stop destination for thoughtful product design
          </p>
          <div className="win-ie__notice">
            <p>ℹ️ This page best viewed in Internet Explorer 6.0 at</p>
            <p>1024×768 resolution</p>
          </div>
          <a
            href={BEHANCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="xp-btn win-ie__cta"
          >
            📁 View Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}
