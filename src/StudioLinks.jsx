import { studio } from "./studio.js";

export function BookingLink() {
  return (
    <a className="booking-link" href={studio.onlineBookingUrl || studio.phone}>
      Записаться
    </a>
  );
}

export function WorkLink() {
  return (
    <a className="work-link" href={studio.pages.work}>
      Смотреть работы
    </a>
  );
}
