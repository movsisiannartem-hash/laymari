import photo from "../assets/hero-eye.webp";

const desktopEdge = "M0 1 C.015 .395 .285 .075 1 0";
const mobileTop = "M0 .417 C.255 .068 .682 -.052 1 .056";
const mobileBottom = "C.787 .956 .286 1.105 0 .901";

export function HeroPhoto() {
  return (
    <div className="hero-photo" aria-hidden="true">
      <svg className="hero-photo__definitions" width="0" height="0" focusable="false">
        <defs>
          <clipPath id="photo-desktop" clipPathUnits="objectBoundingBox">
            <path d={`${desktopEdge} V1Z`} />
          </clipPath>
          <clipPath id="photo-mobile" clipPathUnits="objectBoundingBox">
            <path d={`${mobileTop} V.711 ${mobileBottom}Z`} />
          </clipPath>
        </defs>
      </svg>
      <div className="hero-photo__mask">
        <img src={photo} alt="" width="1536" height="1024" fetchPriority="high" />
      </div>
      <svg className="hero-photo__line hero-photo__line--desktop" viewBox="0 0 1 1" preserveAspectRatio="none" focusable="false">
        <path d={desktopEdge} vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className="hero-photo__line hero-photo__line--mobile" viewBox="0 0 1 1" preserveAspectRatio="none" focusable="false">
        <path d={mobileTop} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
