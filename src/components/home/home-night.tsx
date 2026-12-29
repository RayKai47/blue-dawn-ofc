import Image from "next/image";

import type { HomeImage } from "#/types/home";

type HomeNightProps = {
  image: HomeImage;
};

const HomeNight = ({ image }: HomeNightProps) => {
  return (
    <section className="pin night" id="night">
      <div className="stick" id="nightS">
        <Image
          id="nImg"
          sizes="100vw"
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
        />
        <div className="dim" />
        <div className="txt">
          <h2>天黑了，燈還亮著</h2>
          <p>
            移動游標，用燈籠的光找找看大家在哪。
            喜的、怒的、累的、說不出口的，這片天空都接得住。
          </p>
        </div>
      </div>
    </section>
  );
};

export { HomeNight };
