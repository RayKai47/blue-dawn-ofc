"use client";

import { useRef } from "react";

import { Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";

import { useHomeScroll } from "#/hooks/use-home-scroll";

import { HomeComics } from "#/components/home/home-comics";
import { HomeFooter } from "#/components/home/home-footer";
import { HomeHero } from "#/components/home/home-hero";
import { HomeJoin } from "#/components/home/home-join";
import { HomeManifesto } from "#/components/home/home-manifesto";
import { HomeMemories } from "#/components/home/home-memories";
import { HomeNav } from "#/components/home/home-nav";
import { HomeNight } from "#/components/home/home-night";
import { HomePrinciples } from "#/components/home/home-principles";
import { HomeShip } from "#/components/home/home-ship";
import { HomeVideos } from "#/components/home/home-videos";

import type { HomeContent } from "#/types/home";

import "./home.css";

const serif = Noto_Serif_TC({
  weight: ["500", "900"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-bd-serif",
});

const sans = Noto_Sans_TC({
  weight: ["400", "500"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-bd-sans",
});

type HomeViewProps = {
  content: HomeContent;
};

const HomeView = ({ content }: HomeViewProps) => {
  const { chapters, comics, videos, ship, night, poster } = content;
  const rootRef = useRef<HTMLDivElement>(null);

  useHomeScroll(rootRef);

  return (
    <div ref={rootRef} className={`bd ${serif.variable} ${sans.variable}`}>
      <HomeNav hasMemories={chapters.length > 0} />
      <HomeHero />
      <HomeManifesto />
      {ship && <HomeShip image={ship} />}
      <HomeMemories chapters={chapters} />
      {night && <HomeNight image={night} />}
      <HomeComics comics={comics} />
      {videos.length > 0 && <HomeVideos videos={videos} />}
      <HomePrinciples />
      <HomeJoin poster={poster} />
      <HomeFooter />
    </div>
  );
};

export { HomeView };
