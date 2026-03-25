import {
  BookmarkIcon,
  CommentIcon,
  HeartIcon,
  ShareIcon,
} from '../icons/feedIcons';

export function SideActions({
  avatarAlt,
  avatarLetter,
  avatarUrl,
  comments,
  likes,
  saves,
  shares,
}) {
  return (
    <div className="tt-side">
      <div className="side-item avatar-wrap">
        <div className="avatar-circle">
          {avatarUrl ? (
            <img alt={avatarAlt} className="avatar-image" src={avatarUrl} />
          ) : (
            avatarLetter
          )}
        </div>
        <div className="avatar-plus">+</div>
      </div>

      <div className="side-item">
        <div className="side-ico side-ico-heart">
          <HeartIcon />
        </div>
        <div className="side-num">{likes}</div>
      </div>

      <div className="side-item">
        <div className="side-ico">
          <CommentIcon />
        </div>
        <div className="side-num">{comments}</div>
      </div>

      <div className="side-item">
        <div className="side-ico">
          <BookmarkIcon />
        </div>
        <div className="side-num">{saves}</div>
      </div>

      <div className="side-item">
        <div className="side-ico">
          <ShareIcon />
        </div>
        <div className="side-num">{shares}</div>
      </div>
    </div>
  );
}
