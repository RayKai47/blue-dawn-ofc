import Image from "next/image";

import type { HomeImage } from "#/types/home";

type HomeShipProps = {
  image: HomeImage;
};

const HomeShip = ({ image }: HomeShipProps) => {
  return (
    <section className="pin ship" id="ship">
      <div className="stick">
        <Image
          id="shipImg"
          sizes="300vh"
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
        />
        <div className="txt">
          <h2>準備出發</h2>
          <p>來去隨風，快慢隨心；停下的人，天際裡都有位置。</p>
        </div>
      </div>
    </section>
  );
};

export { HomeShip };
