import type { MemoryChapter } from "./memory";

export type HomeImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type JournalComic = HomeImage & {
  id: string;
  title: string;
};

export type HomeVideo = {
  src: string;
  caption: string;
  // 0~1，影片本身太大聲時調小；不寫就是 1
  volume?: number;
};

// 首頁由後台管理的全部內容；沒放圖的大圖是 null
export type HomeContent = {
  chapters: MemoryChapter[];
  comics: JournalComic[];
  videos: HomeVideo[];
  ship: HomeImage | null;
  night: HomeImage | null;
  poster: HomeImage | null;
};
