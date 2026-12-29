import type { GlobalConfig } from "payload";

/** 首頁大圖：三張各只有一張、會跟著成員更換的圖。 */
export const HomeImages: GlobalConfig = {
  slug: "home-images",
  label: "首頁大圖",
  admin: {
    group: "首頁內容",
    description: "沒有放圖的區塊，首頁會自動隱藏。",
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "ship",
      label: "「準備出發」橫幅",
      type: "upload",
      relationTo: "media",
      admin: { description: "捲動時會橫向移動，建議用很寬的橫圖，例如 2048 × 768" },
    },
    {
      name: "night",
      label: "「天黑了，燈還亮著」合照",
      type: "upload",
      relationTo: "media",
      admin: { description: "訪客用燈籠的光找人，建議用人多、偏暗的橫式合照" },
    },
    {
      name: "poster",
      label: "招生海報",
      type: "upload",
      relationTo: "media",
      admin: { description: "放在「來飛一圈吧」。沒有海報時只隱藏海報，招募方式照常顯示" },
    },
  ],
};
