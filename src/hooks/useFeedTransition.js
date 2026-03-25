import { useEffect, useRef, useState } from 'react';

const SWIPE_THRESHOLD = 70;
const VIDEO_TRANSITION_MS = 320;

const playVideoSafely = async (element) => {
  if (!element) return;

  try {
    await element.play();
  } catch {
    // Browser autoplay policies can still reject the play request.
  }
};

export function useFeedTransition({ currentVideo, isAd, onNext, onPrev }) {
  const gestureRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
  });
  const activeVideoRef = useRef(null);
  const outgoingVideoRef = useRef(null);
  const transitionTimeoutRef = useRef(null);
  const transitionFrameRef = useRef(null);
  const pendingDirectionRef = useRef('next');
  const mainVideoDataRef = useRef(currentVideo);
  const transitionPhaseRef = useRef('idle');
  const outgoingTimeRef = useRef(0);
  const [mainVideoData, setMainVideoData] = useState(currentVideo);
  const [outgoingVideoData, setOutgoingVideoData] = useState(null);
  const [displayedVideo, setDisplayedVideo] = useState(currentVideo);
  const [transitionPhase, setTransitionPhase] = useState('idle');
  const [transitionDirection, setTransitionDirection] = useState('next');

  const isInteractiveTarget = (target) =>
    target instanceof Element &&
    Boolean(target.closest('button, input, textarea, a, label'));

  const handlePointerDown = (event) => {
    if (isAd || isInteractiveTarget(event.target)) {
      gestureRef.current.active = false;
      return;
    }

    gestureRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
    };
  };

  const handlePointerEnd = (event) => {
    if (isAd || transitionPhaseRef.current !== 'idle') {
      gestureRef.current.active = false;
      return;
    }

    const gesture = gestureRef.current;

    if (!gesture.active || gesture.pointerId !== event.pointerId) {
      return;
    }

    gestureRef.current.active = false;

    const deltaX = event.clientX - gesture.startX;
    const deltaY = event.clientY - gesture.startY;
    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    if (absY < SWIPE_THRESHOLD || absY <= absX * 1.15) {
      return;
    }

    if (deltaY < 0) {
      pendingDirectionRef.current = 'next';
      onNext();
      return;
    }

    pendingDirectionRef.current = 'prev';
    onPrev();
  };

  const handlePointerCancel = () => {
    gestureRef.current.active = false;
  };

  useEffect(() => {
    mainVideoDataRef.current = mainVideoData;
  }, [mainVideoData]);

  useEffect(() => {
    transitionPhaseRef.current = transitionPhase;
  }, [transitionPhase]);

  useEffect(() => {
    if (!currentVideo || currentVideo.id === mainVideoDataRef.current?.id) {
      return undefined;
    }

    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
    }

    if (transitionFrameRef.current) {
      cancelAnimationFrame(transitionFrameRef.current);
    }

    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;

      transitionPhaseRef.current = 'loading';
      outgoingTimeRef.current = activeVideoRef.current?.currentTime ?? 0;
      setOutgoingVideoData(displayedVideo);
      setMainVideoData(currentVideo);
      setTransitionDirection(pendingDirectionRef.current || 'next');
      setTransitionPhase('loading');
    });

    return () => {
      cancelled = true;
    };
  }, [currentVideo, displayedVideo]);

  useEffect(() => {
    const element = activeVideoRef.current;

    if (!element || !mainVideoData) {
      return undefined;
    }

    element.muted = true;
    element.defaultMuted = true;
    element.loop = true;
    element.autoplay = true;
    element.playsInline = true;
    element.preload = 'auto';

    if (element.dataset.videoId === mainVideoData.id) {
      playVideoSafely(element);
      return undefined;
    }

    const onLoadedData = async () => {
      await playVideoSafely(element);

      if (transitionPhaseRef.current !== 'loading') {
        return;
      }

      transitionFrameRef.current = requestAnimationFrame(() => {
        transitionPhaseRef.current = 'active';
        setTransitionPhase('active');
      });

      transitionTimeoutRef.current = window.setTimeout(() => {
        setDisplayedVideo(mainVideoData);
        setOutgoingVideoData(null);
        transitionPhaseRef.current = 'idle';
        setTransitionPhase('idle');
        transitionTimeoutRef.current = null;
      }, VIDEO_TRANSITION_MS);
    };

    const onCanPlay = () => {
      playVideoSafely(element);
    };

    const onError = () => {
      console.error('No se pudo reproducir el video');
    };

    element.addEventListener('loadeddata', onLoadedData);
    element.addEventListener('canplay', onCanPlay);
    element.addEventListener('error', onError);
    element.dataset.videoId = mainVideoData.id;
    element.src = mainVideoData.url;
    element.load();

    if (element.readyState >= 2) {
      onLoadedData();
    } else {
      playVideoSafely(element);
    }

    return () => {
      element.pause();
      element.removeEventListener('loadeddata', onLoadedData);
      element.removeEventListener('canplay', onCanPlay);
      element.removeEventListener('error', onError);
    };
  }, [mainVideoData]);

  useEffect(() => {
    const element = outgoingVideoRef.current;

    if (!element) {
      return undefined;
    }

    if (!outgoingVideoData) {
      element.pause();
      element.removeAttribute('src');
      element.load();
      delete element.dataset.videoId;
      return undefined;
    }

    element.muted = true;
    element.defaultMuted = true;
    element.loop = true;
    element.autoplay = true;
    element.playsInline = true;
    element.preload = 'auto';

    element.dataset.videoId = outgoingVideoData.id;
    element.src = outgoingVideoData.url;
    element.load();

    const onLoadedMetadata = () => {
      const targetTime = Math.min(
        outgoingTimeRef.current,
        Math.max((element.duration || 0) - 0.1, 0),
      );

      if (Number.isFinite(targetTime) && targetTime > 0) {
        try {
          element.currentTime = targetTime;
        } catch {
          // Some browsers can reject immediate seeks on fresh media loads.
        }
      }
    };

    const onLoadedData = () => {
      element.pause();
    };

    const onError = () => {
      console.error('No se pudo reproducir el video');
    };

    element.addEventListener('loadedmetadata', onLoadedMetadata);
    element.addEventListener('loadeddata', onLoadedData);
    element.addEventListener('error', onError);

    return () => {
      element.pause();
      element.removeEventListener('loadedmetadata', onLoadedMetadata);
      element.removeEventListener('loadeddata', onLoadedData);
      element.removeEventListener('error', onError);
    };
  }, [outgoingVideoData]);

  useEffect(
    () => () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }

      if (transitionFrameRef.current) {
        cancelAnimationFrame(transitionFrameRef.current);
      }
    },
    [],
  );

  const activeLayerClassName =
    transitionPhase === 'idle'
      ? 'tt-video-layer is-main at-center'
      : transitionPhase === 'loading'
        ? `tt-video-layer is-main is-prep ${
            transitionDirection === 'prev' ? 'from-top' : 'from-bottom'
          }`
        : 'tt-video-layer is-main to-center';

  const outgoingLayerClassName =
    !outgoingVideoData
      ? 'tt-video-layer is-hidden'
      : transitionPhase === 'loading'
        ? 'tt-video-layer is-outgoing at-center'
        : `tt-video-layer is-outgoing ${
            transitionDirection === 'prev' ? 'to-bottom' : 'to-top'
          }`;

  return {
    activeLayerClassName,
    activeVideoRef,
    displayedVideo,
    handlePointerCancel,
    handlePointerDown,
    handlePointerEnd,
    outgoingLayerClassName,
    outgoingVideoData,
    outgoingVideoRef,
  };
}
