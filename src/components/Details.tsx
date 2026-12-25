import { useEffect, useState } from "react";
import { config } from "../config";
import { getCountdown } from "../countdown";
import { formatLongDate } from "../dates";

export function Details() {
  const [count, setCount] = useState(() => getCountdown(config.dateISO));

  useEffect(() => {
    const id = window.setInterval(() => {
      setCount(getCountdown(config.dateISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="details">
      <p className="wipe-line meet">{config.meetUs}</p>
      <p className="wipe-line place">{config.place}</p>
      <p className="wipe-line long-date">{formatLongDate(config.dateISO)}</p>
      <p className="wipe-line time">{config.timeText}</p>

      <div className="countdown anim-countdown" aria-live="polite">
        <div className="countdown-row">
          <div className="countdown-unit">
            <b>{count.days}</b>
            <span>Gün</span>
          </div>
          <i>:</i>
          <div className="countdown-unit">
            <b>{count.hours}</b>
            <span>Saat</span>
          </div>
          <i>:</i>
          <div className="countdown-unit">
            <b>{count.minutes}</b>
            <span>Dakika</span>
          </div>
          <i>:</i>
          <div className="countdown-unit">
            <b>{count.seconds}</b>
            <span>Saniye</span>
          </div>
        </div>
      </div>

      <p className="closing reveal-late">{config.closing}</p>
    </section>
  );
}
