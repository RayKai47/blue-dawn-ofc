import type { CollectionConfig } from "payload";

/** 影片：首頁「動起來的回憶」，會照順序接力播放。 */
export const Videos: CollectionConfig = {
  slug: "videos",
  labels: { singular: "影片", plural: "影片" },
  admin: {
    group: "首頁內容",
    useAsTitle: "caption",
    defaultColumns: ["filename", "caption"],
    description: "只收 mp4。拖曳左側把手可以調整播放順序。一支都沒有時，首頁不會顯示這一區。",
  },
  orderable: true,
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "caption",
      label: "影片說明",
      type: "text",
      required: true,
    },
    {
      name: "volume",
      label: "音量（%）",
      type: "number",
      required: true,
      min: 0,
      max: 100,
      defaultValue: 100,
      admin: { description: "影片本身太大聲時調小，一般維持 100" },
    },
  ],
  upload: {
    staticDir: "media/videos",
    mimeTypes: ["video/mp4"],
  },
};
