import { TOOL_ITEMS } from '../../data/portfolioData';

export function MyToolsContent() {
  const upperRow = TOOL_ITEMS.slice(0, 3);
  const lowerRow = TOOL_ITEMS.slice(3, 6);

  return (
    <div className="win-tools">
      <div className="win-tools__grid">
        {[upperRow, lowerRow].map((row, rowIndex) => (
          <div key={rowIndex} className="win-tools__row">
            {row.map((tool) => (
              <div key={tool.name} className="win-tools__item">
                <div className="win-tools__icon-box">
                  <div className="win-tools__icon-tile">
                    <img
                      src={tool.image}
                      alt={tool.name}
                      className={
                        tool.cropped
                          ? 'win-tools__img win-tools__img--cropped'
                          : 'win-tools__img'
                      }
                      draggable={false}
                    />
                  </div>
                </div>
                <span className="win-tools__label">{tool.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
