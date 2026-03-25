import { AdBrandBadgeIcon } from '../icons/feedIcons';

export function VideoDescription({
  adDescription,
  adTitle,
  displayDesc,
  displaySong,
  displayUser,
  isAd,
}) {
  return (
    <div className="tt-bot">
      {isAd ? (
        <div className="ad-cta-card">
          <div className="ad-cta-icon">
            <AdBrandBadgeIcon />
          </div>
          <div className="ad-cta-copy">
            <div className="ad-cta-title">{adTitle}</div>
            <div className="ad-cta-subtitle">Sign Up Offer</div>
          </div>
          <button className="ad-cta-button" type="button">
            VER TRÁILER
          </button>
        </div>
      ) : null}

      <div className="tt-user">{displayUser}</div>
      <div className="tt-desc">{displayDesc}</div>
      {isAd ? <div className="tt-song">{adDescription}</div> : null}
      {displaySong ? <div className="tt-song">♪ {displaySong}</div> : null}
      {isAd ? <div className="ad-label">Publicidad</div> : null}
    </div>
  );
}
