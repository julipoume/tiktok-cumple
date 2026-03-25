import { useId } from 'react';

export function LiveIcon() {
  return (
    <svg
      aria-hidden="true"
      className="tt-top-icon tt-top-icon-live"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" fill="currentColor" r="1.8" />
      <path
        d="M8.95 9.05a4.25 4.25 0 0 0 0 5.9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.85"
      />
      <path
        d="M15.05 9.05a4.25 4.25 0 0 1 0 5.9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.85"
      />
      <path
        d="M6.3 6.55a8 8 0 0 0 0 10.9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.85"
      />
      <path
        d="M17.7 6.55a8 8 0 0 1 0 10.9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.85"
      />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="tt-top-icon"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="10.5" cy="10.5" r="5.75" stroke="currentColor" strokeWidth="1.85" />
      <path
        d="m14.85 14.85 4.4 4.4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.85"
      />
    </svg>
  );
}

export function HeartIcon() {
  return (
    <svg
      aria-hidden="true"
      className="side-ico-svg side-ico-heart-svg"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 21.35 10.55 20C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09A6 6 0 0 1 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.5z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CommentIcon() {
  const maskId = useId();

  return (
    <svg
      aria-hidden="true"
      className="side-ico-svg side-ico-comment-svg"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <mask id={maskId}>
        <rect width="24" height="24" fill="#fff" />
        <circle cx="8" cy="10.5" fill="#000" r="1.05" />
        <circle cx="12" cy="10.5" fill="#000" r="1.05" />
        <circle cx="16" cy="10.5" fill="#000" r="1.05" />
      </mask>
      <path
        d="M12 4.2c-4.75 0-8.6 2.9-8.6 6.48 0 1.65.83 3.15 2.2 4.3L4.67 19.2c-.1.48.4.86.84.64l3.8-1.94c.86.2 1.76.3 2.69.3 4.75 0 8.6-2.9 8.6-6.52S16.75 4.2 12 4.2"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

export function BookmarkIcon() {
  return (
    <svg
      aria-hidden="true"
      className="side-ico-svg"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 3.5c-.83 0-1.5.67-1.5 1.5v15.54c0 .61.69.97 1.2.62L12 17.52l5.3 3.64c.51.35 1.2-.01 1.2-.62V5c0-.83-.67-1.5-1.5-1.5z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ShareIcon() {
  return (
    <svg
      aria-hidden="true"
      className="side-ico-svg side-ico-share-svg"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 8V4l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"
        fill="currentColor"
      />
    </svg>
  );
}

export function NavHomeIcon() {
  return (
    <svg aria-hidden="true" className="tt-nav-icon" viewBox="0 0 24 24">
      <path
        d="M12 3.2 4.65 9.08c-.93.74-1.4 1.11-1.4 1.72v8.15c0 1.02.83 1.85 1.85 1.85h13.8c1.02 0 1.85-.83 1.85-1.85V10.8c0-.61-.47-.98-1.4-1.72z"
        fill="currentColor"
      />
      <rect fill="#000" height="6.6" rx="1.15" width="2.15" x="10.92" y="11.2" />
    </svg>
  );
}

export function NavFriendsIcon() {
  return (
    <svg aria-hidden="true" className="tt-nav-icon" fill="none" viewBox="0 0 24 24">
      <circle cx="9" cy="8.2" r="2.6" stroke="currentColor" strokeWidth="2" />
      <circle cx="15.9" cy="9.4" r="2.2" stroke="currentColor" strokeWidth="2" />
      <path
        d="M4.7 18.8c0-2.98 2.03-4.8 4.93-4.8h.17c2.9 0 4.93 1.82 4.93 4.8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <path
        d="M14.6 18.5c.16-1.78 1.42-3.02 3.37-3.02 1.8 0 2.95 1.06 3.23 2.8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export function NavMessagesIcon() {
  return (
    <svg aria-hidden="true" className="tt-nav-icon" fill="none" viewBox="0 0 24 24">
      <path
        d="M6.25 5.3h11.5c1.8 0 3.25 1.45 3.25 3.25v7.1c0 1.8-1.45 3.25-3.25 3.25h-4.1l-3.9 2.85c-.72.53-1.75.01-1.75-.88V18.9h-1.75C4.45 18.9 3 17.45 3 15.65v-7.1C3 6.75 4.45 5.3 6.25 5.3Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export function NavProfileIcon() {
  return (
    <svg aria-hidden="true" className="tt-nav-icon" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="7.9" r="3.1" stroke="currentColor" strokeWidth="2" />
      <path
        d="M5.3 19.25c0-3.35 2.7-5.35 6.7-5.35s6.7 2 6.7 5.35"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export function AdBrandBadgeIcon() {
  return (
    <svg aria-hidden="true" className="ad-brand-badge-icon" viewBox="0 0 24 24">
      <circle cx="12" cy="12" fill="currentColor" r="10" />
      <path
        d="M7.25 15.8 11.7 7.7c.15-.3.59-.3.74 0l4.31 8.1c.13.25-.04.55-.33.55h-1.86c-.16 0-.31-.09-.38-.23l-.62-1.18H10.4l-.62 1.18a.43.43 0 0 1-.38.23H7.58c-.3 0-.47-.3-.33-.55Z"
        fill="#0d6dfd"
      />
      <path
        d="M10.95 12.85h2.12l-1.06-2.07-1.06 2.07Z"
        fill="#0d6dfd"
      />
    </svg>
  );
}
