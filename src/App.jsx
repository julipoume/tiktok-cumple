import './App.css';
import { ConfigScreen } from './components/ConfigScreen';
import { FeedScreen } from './components/FeedScreen';
import { useBirthdayTikTok } from './hooks/useBirthdayTikTok';

export default function App() {
  const { state, derived, actions } = useBirthdayTikTok();

  return (
    <div className="app-shell">
      <div className="app">
        {state.screen === 'config' && (
          <ConfigScreen
            activeTab={state.activeTab}
            adMedia={state.adMedia}
            adAfter={state.adAfter}
            feedConfig={state.feedConfig}
            hasMusic={derived.hasMusic}
            videos={state.videos}
            onActiveTabChange={actions.setActiveTab}
            onAdMediaSelect={actions.addAdMedia}
            onRemoveAdMedia={actions.removeAdMedia}
            onReorderAdMedia={actions.moveAdMedia}
            onUpdateAdMedia={actions.updateAdMedia}
            onAvatarSelect={actions.setAvatarFile}
            onAdAfterChange={actions.setAdAfter}
            onFeedConfigChange={actions.setFeedConfigValue}
            onLaunch={actions.launch}
            onMusicSelect={actions.setMusicFile}
            onRemoveVideo={actions.removeVideo}
            onUpdateVideo={actions.updateVideo}
            onUseTestVideo={actions.addTestVideo}
            onVideoAvatarSelect={actions.setVideoAvatar}
            onVideosSelect={actions.addVideos}
          />
        )}

        {(state.screen === 'feed' || state.screen === 'ad') && derived.currentVideo && (
          <FeedScreen
            avatarLetter={derived.avatarLetter}
            currentAdMedia={derived.currentAdMedia}
            feedConfig={state.feedConfig}
            currentVideo={derived.currentVideo}
            isAd={state.screen === 'ad'}
            onBackToConfig={actions.goToConfig}
            onNext={actions.nextVid}
            onPrev={actions.prevVid}
          />
        )}
      </div>
    </div>
  );
}
