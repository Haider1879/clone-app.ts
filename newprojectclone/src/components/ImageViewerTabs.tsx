export interface ImageTab {
  key: string;
  label: string;
  src: string | null;
}

interface ImageViewerTabsProps {
  tabs: ImageTab[];
  activeKey: string;
  onSelect: (key: string) => void;
  hasFile: boolean;
}
//My name is haider
export default function ImageViewerTabs({ tabs, activeKey, onSelect, hasFile }: ImageViewerTabsProps) {
  const active = tabs.find((t) => t.key === activeKey);

  return (
    <>
      <div className="tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`tab ${activeKey === t.key ? "active" : ""}`}
            onClick={() => onSelect(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="viewer">
        {active?.src ? (
          <img src={active.src} alt={active.key} className="viewer-img" />
        ) : (
          <div className="viewer-empty">
            {hasFile ? "No data for this view yet — run a scan." : "Upload an image to begin."}
          </div>
        )}
      </div>
    </>
  );
}
