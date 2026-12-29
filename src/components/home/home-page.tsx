import { connection } from "next/server";

import { getHomeContent } from "#/lib/home-content";

import { HomeView } from "#/components/home/home-view";

const HomePage = async () => {
  // 每次有人打開首頁才讀資料庫，後台改完重新整理就看得到，建置時也不需要連資料庫
  await connection();

  return <HomeView content={await getHomeContent()} />;
};

export { HomePage };
