export function isPublished(data: { draft?: boolean; pubDate: Date }): boolean {
  if (data.draft) return false;
  const tomorrow = new Date();
  tomorrow.setUTCHours(0, 0, 0, 0);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  return data.pubDate < tomorrow;
}
