import photo from "../assets/hero-eye.webp";

const desktopEdge = "M0 1 C.015 .395 .285 .075 1 0";
const mobileTop = "M0 .472 C.268 .060 .683 -.085 1 .038";
const mobileBottom = "C.805 .946 .288 1.128 0 .914";

export function HeroPhoto() {
  return (
    <div className="hero-photo" aria-hidden="true">
      <svg className="hero-photo__definitions" width="0" height="0" focusable="false">
        <defs>
          <clipPath id="photo-desktop" clipPathUnits="objectBoundingBox">
            <path d={`${desktopEdge} V1Z`} />
          </clipPath>
          <clipPath id="photo-mobile" clipPathUnits="objectBoundingBox">
            <path d={`${mobileTop} V.672 ${mobileBottom}Z`} />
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
        <path d="M-.008 .453 C.275 .021 .700 -.093 1.008 .035" vectorEffect="non-scaling-stroke" />
        <path d="M.273 .993 C.532 .991 .808 .891 1.008 .748" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
