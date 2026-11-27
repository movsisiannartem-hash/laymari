import { studio } from "./studio.js";

function ActionArrow() {
  return (
    <svg className="action-arrow" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
      <path d="M3 11 11 3M4.5 3H11v6.5" stroke="currentColor" strokeWidth="1.15" />
    </svg>
  );
}

export function BookingLink({ showArrow = false }) {
  return (
    <a className="booking-link" href={studio.onlineBookingUrl || studio.phone}>
      Записаться
      {showArrow && <ActionArrow />}
    </a>
  );
}

export function WorkLink() {
  return (
    <a className="work-link" href={studio.pages.work}>
      Смотреть работы
      <ActionArrow />
    </a>
  );
}
