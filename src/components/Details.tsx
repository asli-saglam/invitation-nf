import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { config } from "../config";
import { getCountdown } from "../countdown";
import { formatLongDate } from "../dates";

export function Details() {
  const [count, setCount] = useState(() => getCountdown(config.dateISO));
  const buttonRef = useRef<HTMLAnchorElement>(null);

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
      <p className="wipe-line note">{config.note}</p>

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

      <a
        ref={buttonRef}
        className="share-btn anim-button"
        href={config.button.url}
        onMouseEnter={() => buttonRef.current?.style.setProperty("background", "#6a1d24")}
        onMouseLeave={() => buttonRef.current?.style.setProperty("background", "")}
        onPointerDown={() => gsap.to(buttonRef.current, { scale: 0.98, duration: 0.12, ease: "power1.out" })}
        onPointerUp={() => gsap.to(buttonRef.current, { scale: 1, duration: 0.12, ease: "power1.out" })}
        onPointerLeave={() => gsap.to(buttonRef.current, { scale: 1, duration: 0.12, ease: "power1.out" })}
      >
        {config.button.label}
      </a>

      <p className="closing reveal-late">{config.closing}</p>
    </section>
  );
}
