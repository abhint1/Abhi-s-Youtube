const STORAGE_KEY = "abhi-youtube-v1";

const defaults = {
  watchLater: [],
  liked: [],
  history: [],
  queue: [],
  preferences: {
    distractionFree: false,
    dataSaver: false,
    shortsEnabled: true,
    theme: "light",
  },
  stats: { totalWatchSeconds: 0, sessions: 0 },
};

export const readLocalData = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return { ...defaults, ...(saved || {}), preferences: { ...defaults.preferences, ...(saved?.preferences || {}) }, stats: { ...defaults.stats, ...(saved?.stats || {}) } };
  } catch {
    return defaults;
  }
};

export const writeLocalData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("abhi-local-data"));
};

export const updateLocalData = (updater) => {
  const current = readLocalData();
  const next = updater(current);
  writeLocalData(next);
  return next;
};

export const saveVideo = (video, list = "watchLater") => updateLocalData((data) => {
  const id = video?.id?.videoId || video?.id || video?.videoId;
  if (!id) return data;
  const item = { id, title: video?.snippet?.title || video?.title || "Saved video", channelTitle: video?.snippet?.channelTitle || video?.channelTitle || "", thumbnail: video?.snippet?.thumbnails?.high?.url || video?.snippet?.thumbnails?.medium?.url || video?.thumbnail || "", savedAt: Date.now() };
  return { ...data, [list]: [item, ...data[list].filter((entry) => entry.id !== id)] };
});

export const recordWatch = (video) => updateLocalData((data) => {
  const id = video?.id?.videoId || video?.id;
  if (!id) return data;
  const item = { id, title: video?.snippet?.title || "Watched video", channelTitle: video?.snippet?.channelTitle || "", thumbnail: video?.snippet?.thumbnails?.high?.url || "", watchedAt: Date.now() };
  return { ...data, history: [item, ...data.history.filter((entry) => entry.id !== id)].slice(0, 200), stats: { ...data.stats, sessions: data.stats.sessions + 1 } };
});

export const togglePreference = (key, value) => updateLocalData((data) => ({ ...data, preferences: { ...data.preferences, [key]: value } }));
export const removeSavedVideo = (list, id) => updateLocalData((data) => ({ ...data, [list]: data[list].filter((item) => item.id !== id) }));
export const addToQueue = (video) => saveVideo(video, "queue");
export const clearQueue = () => updateLocalData((data) => ({ ...data, queue: [] }));
