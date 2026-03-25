export function MediaStage({
  activeLayerClassName,
  activeVideoRef,
  currentAdMedia,
  isAd,
  outgoingLayerClassName,
  outgoingVideoRef,
}) {
  const isAdVideo = currentAdMedia?.type?.startsWith('video/');

  return (
    <div className={`tt-video-stage ${isAd ? 'is-ad-stage' : ''}`}>
      {isAd ? (
        currentAdMedia ? (
          isAdVideo ? (
            <video
              autoPlay
              className="ad-media active"
              loop
              muted
              playsInline
              preload="auto"
              src={currentAdMedia.url}
            />
          ) : (
            <div
              className="ad-media active"
              style={{ backgroundImage: `url(${currentAdMedia.url})` }}
            />
          )
        ) : (
          <div className="ad-media active ad-media-fallback" />
        )
      ) : (
        <>
          <div className={outgoingLayerClassName}>
            <video autoPlay loop muted playsInline preload="auto" ref={outgoingVideoRef} />
          </div>

          <div className={activeLayerClassName}>
            <video autoPlay loop muted playsInline preload="auto" ref={activeVideoRef} />
          </div>
        </>
      )}
    </div>
  );
}
