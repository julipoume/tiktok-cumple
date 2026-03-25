import { useEffect, useMemo, useRef, useState } from 'react';
import { DESCS, initialFeedConfig, SONGS } from '../constants/content';
import { randomStat, revokeBlobUrl } from '../utils/media';

const TEST_VIDEO_URL =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

const createVideoItem = (source, index) => ({
  id: crypto.randomUUID(),
  file: source.file ?? null,
  fileName: source.fileName,
  type: source.type,
  url: source.url,
  avatarUrl: '',
  user: '',
  desc: DESCS[index % DESCS.length],
  song: SONGS[index % SONGS.length],
  likes: randomStat(5000, 9500),
  comments: randomStat(40, 860),
  saves: randomStat(80, 720),
  shares: randomStat(25, 320),
});

const createAdMediaItem = (file) => ({
  id: crypto.randomUUID(),
  file,
  fileName: file.name,
  type: file.type,
  url: URL.createObjectURL(file),
  caption: '',
});

export function useBirthdayTikTok() {
  const adAudioRef = useRef(null);
  const latestMediaRef = useRef({
    videos: [],
    adMedia: [],
    musicUrl: null,
    avatarUrl: null,
  });

  const [screen, setScreen] = useState('config');
  const [activeTab, setActiveTab] = useState('videos');
  const [videos, setVideos] = useState([]);
  const [adMedia, setAdMedia] = useState([]);
  const [musicUrl, setMusicUrl] = useState(null);
  const [adAfter, setAdAfter] = useState(3);
  const [feedConfig, setFeedConfig] = useState(initialFeedConfig);
  const [curVid, setCurVid] = useState(0);
  const [vidCount, setVidCount] = useState(0);
  const [adDone, setAdDone] = useState(false);
  const [curAdMedia, setCurAdMedia] = useState(0);

  const currentVideo = videos[curVid] ?? null;
  const currentAdMedia = adMedia[curAdMedia] ?? null;

  const avatarLetter = useMemo(
    () => (feedConfig.name?.charAt(0) || 'V').toUpperCase(),
    [feedConfig.name],
  );

  const stopAdAudio = () => {
    if (!adAudioRef.current) return;
    adAudioRef.current.pause();
    adAudioRef.current.currentTime = 0;
    adAudioRef.current = null;
  };
  const goToConfig = () => {
    stopAdAudio();
    setScreen('config');
  };

  const addTestVideo = () => {
    setVideos((prev) => [
      ...prev,
      createVideoItem(
        {
          fileName: 'flower.mp4',
          type: 'video/mp4',
          url: TEST_VIDEO_URL,
        },
        prev.length,
      ),
    ]);
  };

  const addVideos = (files) => {
    if (!files?.length) return;

    const incoming = Array.from(files).map((file, offset) =>
      createVideoItem(
        {
          file,
          fileName: file.name,
          type: file.type,
          url: URL.createObjectURL(file),
        },
        videos.length + offset,
      ),
    );

    setVideos((prev) => [...prev, ...incoming]);
  };

  const addAdMedia = (files) => {
    if (!files?.length) return;

    const incoming = Array.from(files).map((file) => createAdMediaItem(file));

    setAdMedia((prev) => [...prev, ...incoming]);
  };

  const removeVideo = (index) => {
    setVideos((prev) => {
      const next = [...prev];
      const [removed] = next.splice(index, 1);
      revokeBlobUrl(removed?.url);
      revokeBlobUrl(removed?.avatarUrl);
      return next;
    });

    setVidCount((prev) => Math.min(prev, Math.max(videos.length - 1, 0)));

    if (videos.length <= 1) {
      setCurVid(0);
      if (screen === 'feed') {
        setScreen('config');
      }
      return;
    }

    if (index < curVid) {
      setCurVid((prev) => Math.max(prev - 1, 0));
      return;
    }

    if (index === curVid && curVid === videos.length - 1) {
      setCurVid(videos.length - 2);
    }
  };

  const removeAdMedia = (index) => {
    setAdMedia((prev) => {
      const next = [...prev];
      const [removed] = next.splice(index, 1);
      revokeBlobUrl(removed?.url);
      return next;
    });

    if (adMedia.length <= 1) {
      setCurAdMedia(0);
      return;
    }

    if (index < curAdMedia) {
      setCurAdMedia((prev) => Math.max(prev - 1, 0));
      return;
    }

    if (index === curAdMedia && curAdMedia === adMedia.length - 1) {
      setCurAdMedia(adMedia.length - 2);
    }
  };

  const updateVideo = (index, patch) => {
    setVideos((prev) =>
      prev.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    );
  };

  const setVideoAvatar = (index, file) => {
    if (!file) return;

    setVideos((prev) =>
      prev.map((item, itemIndex) => {
        if (itemIndex !== index) return item;
        revokeBlobUrl(item.avatarUrl);
        return {
          ...item,
          avatarUrl: URL.createObjectURL(file),
        };
      }),
    );
  };

  const updateAdMedia = (index, patch) => {
    setAdMedia((prev) =>
      prev.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    );
  };

  const moveAdMedia = (index, direction) => {
    const nextIndex = index + direction;

    setAdMedia((prev) => {
      if (nextIndex < 0 || nextIndex >= prev.length) {
        return prev;
      }

      const next = [...prev];
      [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
      return next;
    });
  };

  const setFeedConfigValue = (key, value) => {
    setFeedConfig((prev) => ({ ...prev, [key]: value }));
  };

  const setMusicFile = (file) => {
    if (!file) return;

    setMusicUrl((prev) => {
      revokeBlobUrl(prev);
      return URL.createObjectURL(file);
    });
  };

  const setAvatarFile = (file) => {
    if (!file) return;

    setFeedConfig((prev) => {
      revokeBlobUrl(prev.avatarUrl);
      return {
        ...prev,
        avatarUrl: URL.createObjectURL(file),
      };
    });
  };

  const launch = () => {
    if (!videos.length) {
      window.alert('¡Subí al menos un video primero! 🎬');
      return;
    }

    stopAdAudio();
    setCurVid(0);
    setVidCount(0);
    setCurAdMedia(0);
    setAdDone(false);
    setScreen('feed');
  };

  const startAd = () => {
    setAdDone(true);
    setScreen('ad');
    setCurAdMedia(0);
    stopAdAudio();

    if (musicUrl) {
      const audio = new Audio(musicUrl);
      adAudioRef.current = audio;
      audio.play().catch(() => {});
    }
  };

  const nextVid = () => {
    const nextCount = vidCount + 1;
    setVidCount(nextCount);

    if (!adDone && nextCount >= adAfter) {
      startAd();
      return;
    }

    setCurVid((prev) => (prev + 1 >= videos.length ? 0 : prev + 1));
  };

  const prevVid = () => {
    setCurVid((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
  };

  const setSafeAdAfter = (value) => {
    const nextValue = Number(value);
    if (Number.isNaN(nextValue)) return;
    setAdAfter(Math.max(1, nextValue));
  };

  useEffect(() => {
    latestMediaRef.current = {
      videos,
      adMedia,
      musicUrl,
      avatarUrl: feedConfig.avatarUrl,
    };
  }, [adMedia, feedConfig.avatarUrl, musicUrl, videos]);

  useEffect(
    () => () => {
      stopAdAudio();

      latestMediaRef.current.videos.forEach((item) => revokeBlobUrl(item.url));
      latestMediaRef.current.videos.forEach((item) => revokeBlobUrl(item.avatarUrl));
      latestMediaRef.current.adMedia.forEach((item) => revokeBlobUrl(item.url));
      revokeBlobUrl(latestMediaRef.current.musicUrl);
      revokeBlobUrl(latestMediaRef.current.avatarUrl);
    },
    [],
  );

  return {
    state: {
      screen,
      activeTab,
      videos,
      adMedia,
      adAfter,
      feedConfig,
      curVid,
      curAdMedia,
    },
    derived: {
      currentVideo,
      currentAdMedia,
      avatarLetter,
      hasMusic: Boolean(musicUrl),
    },
    actions: {
      setActiveTab,
      setFeedConfigValue,
      setAdAfter: setSafeAdAfter,
      setMusicFile,
      setAvatarFile,
      addTestVideo,
      addVideos,
      addAdMedia,
      removeVideo,
      removeAdMedia,
      updateVideo,
      setVideoAvatar,
      updateAdMedia,
      moveAdMedia,
      launch,
      nextVid,
      prevVid,
      goToConfig,
    },
  };
}
