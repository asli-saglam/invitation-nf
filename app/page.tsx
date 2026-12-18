'use client';

import { useEffect, useState } from "react";

const EVENT_DATE = new Date("2027-03-10T19:00:00+03:00");

type Phase = "cover" | "opening" | "open" | "closing";

function getCountdown() {
  const diff = Math.max(0, EVENT_DATE.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

export default function Home() {
  const [phase, setPhase] = useState<Phase>("cover");
  const [count, setCount] = useState(getCountdown());
  const [guest, setGuest] = useState("");
  const [answer, setAnswer] = useState("Katılacağım");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const [shown, setShown] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const id = window.setInterval(() => setCount(getCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (phase === "cover") return;
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        const ids = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target.id).filter(Boolean);
        if (!ids.length) return;
        setShown((current) => {
          const next = { ...current };
          let changed = false;
          ids.forEach((id) => {
            if (!next[id]) { next[id] = true; changed = true; }
          });
          return changed ? next : current;
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -4% 0px" }
    );
    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, [phase]);

  useEffect(() => {
    if (phase !== "opening" && phase !== "closing") return;
    const delay = phase === "opening" ? 880 : 520;
    const next: Phase = phase === "opening" ? "open" : "cover";
    const id = window.setTimeout(() => setPhase(next), delay);
    return () => window.clearTimeout(id);
  }, [phase]);

  const openInvite = () => {
    if (phase !== "cover") return;
    window.scrollTo(0, 0);
    setPhase("opening");
  };

  const closeInvite = () => {
    if (phase !== "open") return;
    window.scrollTo(0, 0);
    setPhase("closing");
  };

  const share = async () => {
    const data = { title: "Nazlı & Fatih", text: "Nişan davetiyemize bekleriz!", url: location.href };
    if (navigator.share) {
      try { await navigator.share(data); } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } catch {}
    }
  };

  const sendRSVP = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const msg = `Merhaba, ben ${guest}. Nazlı & Fatih'in 10 Mart 2027 nişan daveti için yanıtım: ${answer}.${note ? ` Not: ${note}` : ""}`;
    window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  };

  const showCover = phase === "cover" || phase === "opening" || phase === "closing";
  const showInvite = phase === "opening" || phase === "open" || phase === "closing";

  return (
    <main className={`stage stage-${phase}`}>
      <div className="column">
        {showCover && (
          <button
            type="button"
            className={`cover ${phase === "opening" ? "is-leaving" : ""} ${phase === "closing" ? "is-returning" : ""}`}
            onClick={openInvite}
            aria-label="Davetiye zarfını aç"
          >
            <img src="/cover-art.jpg" alt="" />
            <span className="cover-copy">
              <span className="kicker">A Love Letter From</span>
              <span className="names">Nazlı <i>&</i> Fatih</span>
            </span>
            <span className="seal-initials">N <i>&</i> F</span>
            <span className="open-cue">Open the Invitation</span>
          </button>
        )}

        {showInvite && (
          <section className={`invite ${phase === "closing" ? "is-leaving" : "play"}`} aria-label="Nişan davetiyesi">
            <div className="hero-art">
              <img src="/envelope-art.png" alt="Bordo zarfta, çiçeklerle süslenmiş krem nişan davetiyesi" />
              <div className="card-names">
                <strong>Nazlı</strong>
                <i>&</i>
                <strong>Fatih</strong>
              </div>
              <div className="heart-date">10.03.2027</div>
            </div>

            <div className="place">
              <p className="eyebrow">Bizim Evimizde</p>
              <h2>Ordu</h2>
            </div>

            <div className="details">
              <p>10 Mart 2027</p>
              <p>Çarşamba</p>
              <p className="soft">
                Sevgiyle hazırladığımız bu özel günde
                <br />
                sizleri de aramızda görmek isteriz.
              </p>
            </div>

            <div className="countdown">
              <div className="timer" aria-live="polite">
                <div><b>{count.days}</b><small>Gün</small></div>
                <i>:</i>
                <div><b>{String(count.hours).padStart(2, "0")}</b><small>Saat</small></div>
                <i>:</i>
                <div><b>{String(count.minutes).padStart(2, "0")}</b><small>Dakika</small></div>
                <i>:</i>
                <div><b>{String(count.seconds).padStart(2, "0")}</b><small>Saniye</small></div>
              </div>
            </div>

            <form id="rsvp" className={`rsvp reveal${shown.rsvp ? " shown" : ""}`} onSubmit={sendRSVP}>
              <p className="eyebrow">Katılım Bildirimi</p>
              <h3>Bizimle olacak mısınız?</h3>
              <label htmlFor="guest">Adınız Soyadınız</label>
              <input id="guest" value={guest} onChange={(e) => setGuest(e.target.value)} placeholder="Adınızı yazın" required />
              <label htmlFor="answer">Katılım durumunuz</label>
              <select id="answer" value={answer} onChange={(e) => setAnswer(e.target.value)}>
                <option>Katılacağım</option>
                <option>Maalesef katılamayacağım</option>
              </select>
              <label htmlFor="note">Notunuz (isteğe bağlı)</label>
              <textarea id="note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Bize bir not bırakın..." />
              <button type="submit">Yanıtımı WhatsApp ile gönder</button>
              <small>Mesaj WhatsApp&apos;ta gönderilmeden önce sizin onayınıza sunulur.</small>
            </form>

            <p id="closing" className={`closing reveal${shown.closing ? " shown" : ""}`}>Birlikte olmaktan mutluluk duyarız.</p>

            <footer id="finale" className={`reveal${shown.finale ? " shown" : ""}`}>
              <p className="with-love">With Love</p>
              <div className="monogram" aria-hidden="true"><span>N &amp; F</span></div>
              <strong>Nazlı &amp; Fatih</strong>
              <button type="button" onClick={share}>{copied ? "Bağlantı kopyalandı" : "Davetiyeyi paylaş"}</button>
              <button type="button" className="close-link" onClick={closeInvite}>Zarfı kapat</button>
            </footer>
          </section>
        )}
      </div>
    </main>
  );
}
