import type { HomeImage } from "#/types/home";

export const RECRUIT_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd5mkXmzYqVet-opXPwhWZqIUPziVeL4tp8IimqfT9uyL3KPg/viewform";

export const CONTACT_NOTE = "不論哪一種方式，我們都會在方便的時間，盡快與您聯繫。";

export const MANIFESTO = "想一起飛，這裡有伴；人在遠方，天也還在。";

// 不會跟著成員更換的圖。會換的照片、漫畫、影片與大圖都在 Payload 後台管理
export const images = {
  hero: {
    src: "/index/banner/banner-1.png",
    width: 2048,
    height: 768,
    alt: "蔚藍天際：雲海上的天空與飛行船",
  },
  logo: {
    src: "/word-logo.png",
    width: 1024,
    height: 512,
    alt: "蔚藍天際 Blue Dawn",
  },
} satisfies Record<string, HomeImage>;
