import type { CollectionConfig } from "payload";

/** 四格漫畫：首頁「成員的四格日常」。 */
export const Comics: CollectionConfig = {
  slug: "comics",
  labels: { singular: "四格漫畫", plural: "四格漫畫" },
  admin: {
    group: "首頁內容",
    useAsTitle: "title",
    defaultColumns: ["filename", "title"],
    description: "拖曳左側把手可以調整順序。一篇都沒有時，首頁不會顯示這一區。",
  },
  orderable: true,
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "title",
      label: "標題",
      type: "text",
      required: true,
    },
    {
      name: "alt",
      label: "漫畫內容描述",
      type: "text",
      admin: { description: "給看不到圖的人聽的說明，可以不填，不填就用標題" },
    },
  ],
  upload: {
    staticDir: "media/comics",
    mimeTypes: ["image/*"],
  },
};
