import type { HomeImage } from "./home";

export type MemoryPhoto = {
  image: HomeImage;
  caption: string;
};

export type MemoryChapterInfo = {
  id: string;
  title: string;
  en: string;
  // 每個字串是一行，進場時會一行一行浮出
  intro: string[];
};

export type MemoryChapter = MemoryChapterInfo & {
  photos: MemoryPhoto[];
};
