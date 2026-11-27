import logo from "../assets/laymari-logo.svg";
import { HeroPhoto } from "./HeroPhoto.jsx";
import { StudioMenu } from "./StudioMenu.jsx";
import { BookingLink, WorkLink } from "./StudioLinks.jsx";

export function App() {
  return (
    <div className="studio-hero">
      <header className="studio-header">
        <p className="studio-header__label">Студия бровей <br />и ресниц · Пермь</p>
        <StudioMenu />
      </header>

      <main className="hero">
        <img className="hero__logo" src={logo} alt="ЛАЙМАРИ" width="1128" height="194" fetchPriority="high" />
        <HeroPhoto />
        <div className="hero__copy">
          <h1 className="hero__title">
            <span>Искусство</span>{" "}
            <em>вашего</em>{" "}
            <span>взгляда.</span>
          </h1>
          <div className="hero__actions">
            <BookingLink showArrow />
            <WorkLink />
          </div>
        </div>
      </main>
    </div>
  );
}
