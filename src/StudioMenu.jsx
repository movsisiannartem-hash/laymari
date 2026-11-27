import { useRef, useState } from "react";
import logo from "../assets/laymari-logo.png";
import menuIcon from "../assets/icons/menu-2.svg";
import closeIcon from "../assets/icons/x.svg";
import { BookingLink } from "./StudioLinks.jsx";
import { studio } from "./studio.js";

const menuItems = [
  ["Услуги", studio.pages.services],
  ["Наши работы", studio.pages.work],
  ["О студии", studio.pages.about],
  ["Контакты", studio.pages.contact],
];

export function StudioMenu() {
  const trigger = useRef(null);
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const [isOpen, setOpen] = useState(false);

  function openMenu() {
    dialog.current.showModal();
    setOpen(true);
    closeButton.current.focus({ preventScroll: true });
  }

  function closeMenu() {
    dialog.current.close();
  }

  function restoreFocus() {
    if (dialog.current.open) return;
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
  }

  function keepTabInMenu(event) {
    if (event.key !== "Tab") return;

    const controls = dialog.current.querySelectorAll("button, a[href]");
    const first = controls[0];
    const last = controls[controls.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <>
      <button
        ref={trigger}
        className="icon-button menu-toggle"
        type="button"
        aria-label="Открыть меню"
        aria-haspopup="dialog"
        aria-controls="studio-menu"
        aria-expanded={isOpen}
        onClick={openMenu}
      >
        <img src={menuIcon} alt="" />
      </button>

      <dialog
        ref={dialog}
        id="studio-menu"
        className="studio-menu"
        aria-label="Меню студии"
        onClose={restoreFocus}
        onKeyDown={keepTabInMenu}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="studio-menu__panel">
          <div className="studio-menu__header">
            <img src={logo} alt="ЛАЙМАРИ" width="1128" height="194" />
            <button
              ref={closeButton}
              className="icon-button menu-close"
              type="button"
              aria-label="Закрыть меню"
              onClick={closeMenu}
            >
              <img src={closeIcon} alt="" />
            </button>
          </div>
          <nav className="studio-menu__nav" aria-label="Разделы студии">
            <ul>
              {menuItems.map(([label, href]) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="studio-menu__booking">
            <BookingLink />
          </div>
        </div>
      </dialog>
    </>
  );
}
