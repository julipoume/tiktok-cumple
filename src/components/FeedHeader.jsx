import { LiveIcon, SearchIcon } from '../icons/feedIcons';

export function FeedHeader({ onBackToConfig }) {
  return (
    <div className="tt-top">
      <button
        aria-label="Configuración"
        className="tt-top-btn tt-top-left"
        onClick={onBackToConfig}
        type="button"
      >
        <LiveIcon />
      </button>

      <div className="tt-tabs-wrap">
        <div className="tt-tabs">
          <div className="tt-tab">Explorar</div>
          <div className="tt-tab">Siguiendo</div>
          <div className="tt-tab active">Para ti</div>
        </div>
      </div>

      <button
        aria-label="Buscar"
        className="tt-top-btn tt-top-right"
        type="button"
      >
        <SearchIcon />
      </button>
    </div>
  );
}
