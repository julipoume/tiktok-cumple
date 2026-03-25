export const randomStat = (base, spread) => {
  const value = base + Math.floor(Math.random() * spread);
  return value >= 1000 ? `${(value / 1000).toFixed(1)} mil` : `${value}`;
};

export const revokeBlobUrl = (url) => {
  if (typeof url === 'string' && url.startsWith('blob:')) {
    URL.revokeObjectURL(url);
  }
};
