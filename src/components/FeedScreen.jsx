import { BottomNav } from './BottomNav';
import { FeedHeader } from './FeedHeader';
import { MediaStage } from './MediaStage';
import { SideActions } from './SideActions';
import { VideoDescription } from './VideoDescription';
import { useFeedTransition } from '../hooks/useFeedTransition';

export function FeedScreen({
  avatarLetter = 'M',
  currentAdMedia,
  feedConfig,
  currentVideo,
  isAd = false,
  onBackToConfig,
  onNext,
  onPrev,
}) {
  const transition = useFeedTransition({ currentVideo, isAd, onNext, onPrev });

  const isVideoData = transition.displayedVideo;
  const caption = currentAdMedia?.caption?.trim();

  const displayData = {
    title: isAd ? (caption || feedConfig.title) : (isVideoData.title || 'MALENA XV'),
    body: isAd ? (caption || feedConfig.msg || 'Haz clic para ver el tráiler...') : isVideoData.desc,
    username: isAd ? 'Paramount+' : (isVideoData.user || feedConfig.user || '@malenaxv'),
    description: isAd ? feedConfig.tag : isVideoData.desc,
    song: isAd ? undefined : isVideoData.song,
    avatarUrl: isVideoData.avatarUrl || '',
  };

  const getAvatarLetter = () => {
    const source = isVideoData.user || feedConfig.user || feedConfig.name || avatarLetter;
    return source.replace('@', '').charAt(0).toUpperCase() || 'M';
  };

  return (
    <div
      className="screen screen-phone select-none"
      id="feed-screen"
      onPointerCancel={transition.handlePointerCancel}
      onPointerDown={transition.handlePointerDown}
      onPointerUp={transition.handlePointerEnd}
    >
      <MediaStage
        activeLayerClassName={transition.activeLayerClassName}
        activeVideoRef={transition.activeVideoRef}
        currentAdMedia={currentAdMedia}
        isAd={isAd}
        outgoingLayerClassName={transition.outgoingLayerClassName}
        outgoingVideoRef={transition.outgoingVideoRef}
      />

      <div className={`screen-overlay transition-opacity duration-500 ${isAd ? 'ad-overlay opacity-80' : 'opacity-40'}`} />

      <FeedHeader onBackToConfig={onBackToConfig} />

      <SideActions
        avatarAlt={feedConfig.user || feedConfig.name}
        avatarLetter={getAvatarLetter()}
        avatarUrl={displayData.avatarUrl}
        comments={isVideoData.comments ?? '15k'}
        likes={isVideoData.likes ?? '150k'}
        saves={isVideoData.saves ?? '1.5k'}
        shares={isVideoData.shares ?? '500'}
      />

      <VideoDescription
        adDescription={displayData.body}
        adTitle={displayData.title}
        displayDesc={displayData.description}
        displaySong={displayData.song}
        displayUser={displayData.username}
        isAd={isAd}
      />

      <BottomNav />
    </div>
  );
}
