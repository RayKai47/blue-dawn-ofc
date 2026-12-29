import type { MemoryChapterInfo } from "../types/memory";

// 回憶區的主題與開場文字。照片在 Payload 後台的「回憶照片」管理。
// 新增主題：在這裡加一個章節，後台的「主題」選單會自動多一個選項（沒有照片的主題不會顯示）。
// id 會存進資料庫，已經有照片的主題不要改 id。
export const MEMORY_CHAPTERS: MemoryChapterInfo[] = [
  {
    id: "events",
    title: "特別活動",
    en: "EVENTS",
    intro: [
      "特別的日子，值得好好留下來。",
      "大家擠進同一個畫面的那一刻，就是紀念。",
    ],
  },
  {
    id: "raids",
    title: "副本通關",
    en: "RAIDS",
    intro: [
      "有人扛、有人補、有人在後面喊加油。",
      "一起走到最後，才叫通關。",
    ],
  },
  {
    id: "hangout",
    title: "休閒日常",
    en: "HANGOUT",
    intro: [
      "營火旁、海邊、草地上。",
      "不趕路，慢慢聊，天都還在。",
    ],
  },
];

// 「回憶牆」（三欄自動捲動）目前先隱藏；要重新開啟，改成 true 即可
export const SHOW_MEMORY_WALL = false;

// 「回憶牆」分頁的標題與開場文字
export const MEMORY_WALL = {
  id: "all",
  title: "回憶牆",
  en: "WALL",
  intro: ["所有照片一起慢慢流動。", "停在哪一張，都是一段故事。"],
} satisfies MemoryChapterInfo;
