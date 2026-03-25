import {
  AdMediaSettingsCard,
  ConfigField,
  ConfigStatCard,
  ConfigTabButton,
  ConfigUploadZone,
  MediaEmptyState,
  VideoSettingsCard,
} from './ConfigScreenParts';

export function ConfigScreen({
  activeTab,
  adMedia,
  adAfter,
  feedConfig,
  hasMusic,
  videos,
  onActiveTabChange,
  onAdMediaSelect,
  onRemoveAdMedia,
  onReorderAdMedia,
  onUpdateAdMedia,
  onAvatarSelect,
  onAdAfterChange,
  onFeedConfigChange,
  onLaunch,
  onMusicSelect,
  onRemoveVideo,
  onUpdateVideo,
  onUseTestVideo,
  onVideoAvatarSelect,
  onVideosSelect,
}) {
  const stats = [
    ['Videos', videos.length],
    ['Publicidad', adMedia.length],
    ['Música', hasMusic ? 'Lista' : 'Opcional'],
  ];

  const tabs = [
    ['videos', 'Videos'],
    ['fotos', 'Publicidad'],
    ['custom', 'Personalizar'],
  ];

  return (
    <div className="screen" id="config-screen">
      <div className="cfg-header">
        <div>
          <span className="eyebrow">TikTok Birthday Cut</span>
          <h1>Una sorpresa armada como si fuera su feed.</h1>
          <p>
            Cargá videos, prepará la publicidad y personalizá el feed con tu estilo.
          </p>
        </div>

        <div className="cfg-stats">
          {stats.map(([label, value]) => (
            <ConfigStatCard key={label} label={label} value={value} />
          ))}
        </div>
      </div>

      <div className="cfg-tabs">
        {tabs.map(([tabId, label]) => (
          <ConfigTabButton
            isActive={activeTab === tabId}
            key={tabId}
            label={label}
            onClick={() => onActiveTabChange(tabId)}
          />
        ))}
      </div>

      <div className="cfg-body">
        {activeTab === 'videos' && (
          <section className="cfg-panel active">
            <p className="hint">
              Subí los videos que van a aparecer en el feed antes del cambio de pantalla.
            </p>

            <div className="cfg-actions-row">
              <ConfigUploadZone
                accept="video/*"
                icon="🎬"
                multiple
                onChange={(e) => onVideosSelect(e.target.files)}
                subtitle="MP4 recomendado"
                title="Tocá para subir videos"
              />

              <button className="test-btn" onClick={onUseTestVideo} type="button">
                Usar video de prueba
              </button>
            </div>

            <div className="media-list">
              {!videos.length && (
                <MediaEmptyState
                  text="Subí al menos un clip para poder iniciar la experiencia."
                  title="Todavía no hay videos"
                />
              )}

              {videos.map((video, index) => (
                <VideoSettingsCard
                  feedConfigName={feedConfig.name}
                  index={index}
                  key={video.id}
                  onRemoveVideo={onRemoveVideo}
                  onUpdateVideo={onUpdateVideo}
                  onVideoAvatarSelect={onVideoAvatarSelect}
                  video={video}
                />
              ))}
            </div>
          </section>
        )}

        {activeTab === 'fotos' && (
          <section className="cfg-panel active">
            <div className="inline-fields">
              <ConfigField label="Mostrar anuncio luego de">
                <input
                  min={1}
                  onChange={(e) => onAdAfterChange(e.target.value)}
                  type="number"
                  value={adAfter}
                />
              </ConfigField>
            </div>

            <ConfigUploadZone
              accept="image/*,video/*"
              icon="📣"
              multiple
              onChange={(e) => onAdMediaSelect(e.target.files)}
              subtitle="JPG, PNG, WEBP o MP4"
              title="Tocá para subir fotos o videos"
            />

            <div className="media-list">
              {!adMedia.length && (
                <MediaEmptyState
                  text="Esta pieza se va a mostrar como la publicidad sorpresa dentro de la experiencia."
                  title="Todavía no hay publicidad cargada"
                />
              )}

              {adMedia.map((item, index) => (
                <AdMediaSettingsCard
                  index={index}
                  item={item}
                  key={item.id}
                  onRemoveAdMedia={onRemoveAdMedia}
                  onReorderAdMedia={onReorderAdMedia}
                  onUpdateAdMedia={onUpdateAdMedia}
                />
              ))}
            </div>
          </section>
        )}

        {activeTab === 'custom' && (
          <section className="cfg-panel active">
            <div className="fields-grid">
              <ConfigField label="Nombre">
                <input
                  onChange={(e) => onFeedConfigChange('name', e.target.value)}
                  value={feedConfig.name}
                />
              </ConfigField>

              <ConfigField label="@usuario TikTok">
                <input
                  onChange={(e) => onFeedConfigChange('user', e.target.value)}
                  value={feedConfig.user}
                />
              </ConfigField>

              <ConfigField fullWidth label="Título del estreno">
                <input
                  onChange={(e) => onFeedConfigChange('title', e.target.value)}
                  value={feedConfig.title}
                />
              </ConfigField>

              <ConfigField label="Tagline">
                <input
                  onChange={(e) => onFeedConfigChange('tag', e.target.value)}
                  value={feedConfig.tag}
                />
              </ConfigField>

              <ConfigField label="Año">
                <input
                  onChange={(e) => onFeedConfigChange('year', e.target.value)}
                  value={feedConfig.year}
                />
              </ConfigField>

              <ConfigField fullWidth label="Mensaje destacado">
                <textarea
                  onChange={(e) => onFeedConfigChange('msg', e.target.value)}
                  value={feedConfig.msg}
                />
              </ConfigField>
            </div>

            <ConfigUploadZone
              accept="image/*"
              className="music-zone"
              iconClassName="avatar-upload-preview"
              icon={
                feedConfig.avatarUrl ? (
                  <img alt="Avatar" className="avatar-upload-image" src={feedConfig.avatarUrl} />
                ) : (
                  <span>{(feedConfig.name?.charAt(0) || 'V').toUpperCase()}</span>
                )
              }
              onChange={(e) => onAvatarSelect(e.target.files?.[0])}
              subtitle="JPG, PNG o WEBP"
              title={feedConfig.avatarUrl ? 'Cambiar foto de avatar' : 'Subir foto de avatar'}
            />

            <ConfigUploadZone
              accept="audio/*"
              className="music-zone"
              icon="🎵"
              onChange={(e) => onMusicSelect(e.target.files?.[0])}
              subtitle={hasMusic ? 'Archivo listo para reproducir' : 'MP3, AAC o WAV'}
              title="Subir canción del anuncio"
            />
          </section>
        )}
      </div>

      <div className="cfg-footer">
        <p className="footer-note">
          {videos.length
            ? 'Todo listo para lanzar el feed.'
            : 'Necesitás al menos un video para iniciar.'}
        </p>
        <button className="start-btn" onClick={onLaunch} type="button">
          Iniciar TikTok
        </button>
      </div>
    </div>
  );
}
