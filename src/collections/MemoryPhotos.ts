import type { CollectionConfig } from "payload";

import { MEMORY_CHAPTERS } from "../constants/memories";

/** 回憶照片：首頁「回憶」區。一筆就是一張照片，選好主題就會出現在對應的分頁。 */
export const MemoryPhotos: CollectionConfig = {
  slug: "memory-photos",
  labels: { singular: "回憶照片", plural: "回憶照片" },
  admin: {
    group: "首頁內容",
    useAsTitle: "caption",
    defaultColumns: ["filename", "caption", "chapter"],
    description: "拖曳左側把手可以調整順序。某個主題沒有照片時，首頁不會顯示那個主題。",
  },
  // 列表可以拖曳排序，前台照這個順序顯示
  orderable: true,
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "chapter",
      label: "主題",
      type: "select",
      required: true,
      options: MEMORY_CHAPTERS.map(({ id, title }) => ({ label: title, value: id })),
    },
    {
      name: "caption",
      label: "照片上的一句話",
      type: "text",
      required: true,
    },
  ],
  upload: {
    staticDir: "media/memories",
    mimeTypes: ["image/*"],
  },
};
