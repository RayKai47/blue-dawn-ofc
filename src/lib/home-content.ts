import { getPayload } from "payload";

import config from "@payload-config";

import { MEMORY_CHAPTERS } from "#/constants/memories";

import type { HomeContent, HomeImage } from "#/types/home";
import type { Media } from "#/payload-types";

type UploadedFile = Pick<Media, "url" | "width" | "height">;

// 檔案資訊不完整（例如圖片讀不出尺寸）就當作沒有這張圖
function toImage(file: UploadedFile, alt: string): HomeImage | null {
  if (!file.url || !file.width || !file.height) return null;

  return { src: file.url, width: file.width, height: file.height, alt };
}

function toBanner(value: number | Media | null | undefined): HomeImage | null {
  return value && typeof value === "object" ? toImage(value, value.alt) : null;
}

/** 從 Payload 讀出首頁內容，順序就是後台列表拖曳的順序。 */
async function getHomeContent(): Promise<HomeContent> {
  const payload = await getPayload({ config });
  const [photos, comics, videos, banners] = await Promise.all([
    payload.find({ collection: "memory-photos", sort: "_order", pagination: false }),
    payload.find({ collection: "comics", sort: "_order", pagination: false }),
    payload.find({ collection: "videos", sort: "_order", pagination: false }),
    payload.findGlobal({ slug: "home-images", depth: 1 }),
  ]);

  return {
    chapters: MEMORY_CHAPTERS.map((chapter) => ({
      ...chapter,
      photos: photos.docs.flatMap((photo) => {
        const image = photo.chapter === chapter.id ? toImage(photo, photo.caption) : null;

        return image ? [{ image, caption: photo.caption }] : [];
      }),
    })).filter((chapter) => chapter.photos.length > 0),
    comics: comics.docs.flatMap((comic) => {
      const image = toImage(comic, comic.alt || comic.title);

      return image ? [{ ...image, id: String(comic.id), title: comic.title }] : [];
    }),
    videos: videos.docs.flatMap((video) => {
      return video.url ? [{ src: video.url, caption: video.caption, volume: video.volume / 100 }] : [];
    }),
    ship: toBanner(banners.ship),
    night: toBanner(banners.night),
    poster: toBanner(banners.poster),
  };
}

export { getHomeContent };
