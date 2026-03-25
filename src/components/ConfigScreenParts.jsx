function joinClassNames(...values) {
  return values.filter(Boolean).join(' ');
}

export function MediaEmptyState({ title, text }) {
  return (
    <div className="empty-state">
      <div className="empty-state-title">{title}</div>
      <p>{text}</p>
    </div>
  );
}

export function ConfigStatCard({ label, value }) {
  return (
    <div className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export function ConfigTabButton({ isActive, label, onClick }) {
  return (
    <button
      className={`cfg-tab ${isActive ? 'active' : ''}`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

export function ConfigField({ children, fullWidth = false, label }) {
  return (
    <div className={joinClassNames('field', fullWidth && 'field-full')}>
      <label>{label}</label>
      {children}
    </div>
  );
}

export function ConfigUploadZone({
  accept,
  className,
  icon,
  iconClassName,
  multiple = false,
  onChange,
  subtitle,
  title,
}) {
  return (
    <label className={joinClassNames('upload-zone', className)}>
      <div className={joinClassNames('uz-icon', iconClassName)}>{icon}</div>
      <p>
        <span>{title}</span>
        <small>{subtitle}</small>
      </p>
      <input
        accept={accept}
        hidden
        multiple={multiple}
        onChange={onChange}
        type="file"
      />
    </label>
  );
}

export function VideoSettingsCard({
  feedConfigName,
  index,
  onRemoveVideo,
  onUpdateVideo,
  onVideoAvatarSelect,
  video,
}) {
  const fallbackLetter = (
    video.user?.replace('@', '').charAt(0) ||
    feedConfigName?.charAt(0) ||
    'V'
  ).toUpperCase();

  const statFields = [
    ['Likes', 'likes'],
    ['Comentarios', 'comments'],
    ['Guardados', 'saves'],
    ['Compartidos', 'shares'],
  ];

  return (
    <div className="media-item">
      <div className="media-thumb-vid">▶</div>

      <div className="media-body">
        <div className="media-heading">
          <div className="media-name">{video.fileName}</div>
          <div className="media-order">Video #{index + 1}</div>
        </div>

        <div className="fields-grid compact">
          <ConfigField label="Usuario">
            <input
              onChange={(e) => onUpdateVideo(index, { user: e.target.value })}
              value={video.user}
            />
          </ConfigField>

          <ConfigUploadZone
            accept="image/*"
            className="compact-upload field-full"
            iconClassName="avatar-upload-preview"
            icon={
              video.avatarUrl ? (
                <img
                  alt="Avatar del video"
                  className="avatar-upload-image"
                  src={video.avatarUrl}
                />
              ) : (
                <span>{fallbackLetter}</span>
              )
            }
            onChange={(e) => onVideoAvatarSelect(index, e.target.files?.[0])}
            subtitle="JPG, PNG o WEBP"
            title={video.avatarUrl ? 'Cambiar avatar del video' : 'Subir avatar del video'}
          />

          <ConfigField label="Canción">
            <input
              onChange={(e) => onUpdateVideo(index, { song: e.target.value })}
              value={video.song}
            />
          </ConfigField>

          <ConfigField fullWidth label="Descripción">
            <input
              onChange={(e) => onUpdateVideo(index, { desc: e.target.value })}
              value={video.desc}
            />
          </ConfigField>

          {statFields.map(([label, key]) => (
            <ConfigField key={key} label={label}>
              <input
                onChange={(e) => onUpdateVideo(index, { [key]: e.target.value })}
                value={video[key]}
              />
            </ConfigField>
          ))}
        </div>
      </div>

      <div className="media-actions">
        <button
          className="btn-xs del"
          onClick={() => onRemoveVideo(index)}
          type="button"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export function AdMediaSettingsCard({
  index,
  item,
  onRemoveAdMedia,
  onReorderAdMedia,
  onUpdateAdMedia,
}) {
  const isVideo = item.type?.startsWith('video/');

  return (
    <div className="media-item">
      {isVideo ? (
        <video
          className="media-thumb media-thumb-video"
          muted
          playsInline
          preload="metadata"
          src={item.url}
        />
      ) : (
        <img alt={item.fileName} className="media-thumb" src={item.url} />
      )}

      <div className="media-body">
        <div className="media-heading">
          <div className="media-name">{item.fileName}</div>
          <div className="media-order">
            {isVideo ? 'Video' : 'Foto'} publicitaria #{index + 1}
          </div>
        </div>

        <ConfigField label="Texto de la publicidad">
          <input
            onChange={(e) => onUpdateAdMedia(index, { caption: e.target.value })}
            placeholder="Texto para esta pieza"
            type="text"
            value={item.caption}
          />
        </ConfigField>
      </div>

      <div className="media-actions">
        <button onClick={() => onReorderAdMedia(index, -1)} type="button">
          ↑
        </button>
        <button onClick={() => onReorderAdMedia(index, 1)} type="button">
          ↓
        </button>
        <button
          className="btn-xs del"
          onClick={() => onRemoveAdMedia(index)}
          type="button"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
