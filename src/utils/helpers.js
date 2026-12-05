export const MAX_WORDS = 1000;
export const CATEGORIES = ["Technology", "Lifestyle", "Travel", "Education", "Food", "Other"];

export const countWords = (text) => {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
};

export const readTime = (text) => Math.max(1, Math.ceil(countWords(text) / 200));

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// Accepts a YouTube link or a direct .mp4/.webm/.ogg link
export function getVideo(url) {
  if (!url) return null;
  const yt = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/
  );
  if (yt) return { type: "embed", src: `https://www.youtube.com/embed/${yt[1]}` };
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) return { type: "file", src: url };
  return null;
}

export const EMPTY_FORM = {
  title: "",
  author: "",
  category: "Technology",
  imageUrl: "",
  videoUrl: "",
  content: "",
};