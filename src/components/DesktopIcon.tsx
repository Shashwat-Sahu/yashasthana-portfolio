import type { DesktopAppConfig } from '../types/desktop';

interface DesktopIconProps {
  app: DesktopAppConfig;
  isSelected: boolean;
  onSelect: () => void;
  onOpen: () => void;
}

export function DesktopIcon({
  app,
  isSelected,
  onSelect,
  onOpen,
}: DesktopIconProps) {
  return (
    <button
      type="button"
      className={`xp-desktop-icon ${isSelected ? 'is-selected' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
        onOpen();
      }}
    >
      <span className="xp-desktop-icon__glyph">
        {app.iconImage ? (
          <img
            src={app.iconImage}
            alt={app.desktopLabel.join(' ')}
            className="xp-desktop-icon__img"
            draggable={false}
          />
        ) : (
          <span className="xp-desktop-icon__emoji">{app.iconEmoji}</span>
        )}
      </span>
      <span className="xp-desktop-icon__label">
        {app.desktopLabel.map((line) => (
          <span key={line} className="xp-desktop-icon__label-line">
            {line}
          </span>
        ))}
      </span>
    </button>
  );
}
