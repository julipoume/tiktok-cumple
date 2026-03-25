import {
  NavFriendsIcon,
  NavHomeIcon,
  NavMessagesIcon,
  NavProfileIcon,
} from '../icons/feedIcons';

export function BottomNav() {
  return (
    <div className="tt-nav">
      <div className="tt-nav-item active">
        <NavHomeIcon />
        <span>Inicio</span>
      </div>

      <div className="tt-nav-item">
        <NavFriendsIcon />
        <span>Amigos</span>
      </div>

      <button aria-label="Crear" className="tt-nav-create" type="button">
        <span className="tt-nav-create-shadow left" />
        <span className="tt-nav-create-shadow right" />
        <span className="tt-nav-create-core">+</span>
      </button>

      <div className="tt-nav-item">
        <div className="tt-nav-icon-wrap">
          <NavMessagesIcon />
          <span className="tt-nav-badge">17</span>
        </div>
        <span>Mensajes</span>
      </div>

      <div className="tt-nav-item">
        <NavProfileIcon />
        <span>Perfil</span>
      </div>
    </div>
  );
}
