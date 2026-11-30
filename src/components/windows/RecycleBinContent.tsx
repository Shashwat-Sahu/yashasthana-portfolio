interface RecycleBinContentProps {
  emptiedMessage: string | null;
}

export function RecycleBinContent({ emptiedMessage }: RecycleBinContentProps) {
  return (
    <div className="win-recycle">
      <div className="win-recycle__inner">
        <div className="win-recycle__icon" aria-hidden="true">
          🗑️
        </div>
        <p className="win-recycle__title">
          {emptiedMessage ?? 'The Recycle Bin is empty.'}
        </p>
        <p className="win-recycle__subtitle">
          No bad design decisions here... yet.
        </p>
      </div>
    </div>
  );
}
