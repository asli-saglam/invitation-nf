import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { config } from "../config";
import { getCountdown } from "../countdown";
import { formatLongDate } from "../dates";
import { shareInvite } from "../share";

export function Details() {
  const [count, setCount] = useState(() => getCountdown(config.dateISO));
  const [shareLabel, setShareLabel] = useState(config.share.label);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const copiedTimer = useRef<number>(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCount(getCountdown(config.dateISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(copiedTimer.current);
  }, []);

  async function onShare() {
    const result = await shareInvite(config.share.title, config.share.text);
    if (result !== "copied") return;
    setShareLabel(config.share.copied);
    window.clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => {
      setShareLabel(config.share.label);
    }, 2000);
  }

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

      <button
        ref={buttonRef}
        type="button"
        className="share-btn anim-button"
        onClick={() => void onShare()}
        onMouseEnter={() => buttonRef.current?.style.setProperty("background", "#6a1d24")}
        onMouseLeave={() => buttonRef.current?.style.setProperty("background", "")}
        onPointerDown={() => gsap.to(buttonRef.current, { scale: 0.98, duration: 0.12, ease: "power1.out" })}
        onPointerUp={() => gsap.to(buttonRef.current, { scale: 1, duration: 0.12, ease: "power1.out" })}
        onPointerLeave={() => gsap.to(buttonRef.current, { scale: 1, duration: 0.12, ease: "power1.out" })}
      >
        {shareLabel}
      </button>

      <p className="closing reveal-late">{config.closing}</p>
    </section>
  );
}
