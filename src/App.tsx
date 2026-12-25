import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { preloadAssets } from "./assets";
import { Details } from "./components/Details";
import { EnvelopeScene } from "./components/EnvelopeScene";
import { Footer } from "./components/Footer";
import { Intro } from "./components/Intro";
import { config } from "./config";
import { clearWipe, prefersReducedMotion, wipeMask } from "./motion";

type Phase = "intro" | "opening" | "open";

export default function App() {
  const ready = true;
  const [phase, setPhase] = useState<Phase>("intro");
  const [cycle, setCycle] = useState(0);
  const introRef = useRef<HTMLButtonElement>(null);
  const introTl = useRef<gsap.core.Timeline | null>(null);
  const openTl = useRef<gsap.core.Timeline | null>(null);
  const speed = useRef(1);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = prefersReducedMotion();
    void preloadAssets();
  }, []);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("is-loading", !ready);
    document.body.classList.toggle("is-loading", !ready);
  }, [ready]);

  useLayoutEffect(() => {
    const locked = phase !== "open";
    document.documentElement.classList.toggle("is-locked", locked);
    document.body.classList.toggle("is-locked", locked);
    if (locked) window.scrollTo(0, 0);
  }, [phase]);

  useLayoutEffect(() => {
    if (!ready) return;
    try {
      hideScene();
      playIntro();
    } catch {
      introRef.current?.classList.add("is-static");
      document.querySelectorAll<HTMLElement>(".intro-word, .intro-cta").forEach((node) => {
        node.style.opacity = "1";
        node.style.transform = "none";
      });
    }
    return () => {
      introTl.current?.kill();
      openTl.current?.kill();
    };
  }, [ready, cycle]);

  useEffect(() => {
    if (phase !== "open") return;
    const nodes = document.querySelectorAll<HTMLElement>(".reveal-late");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const node = entry.target as HTMLElement;
          if (node.dataset.shown === "1") return;
          node.dataset.shown = "1";
          if (reduced.current) {
            gsap.to(node, { opacity: 1, duration: 0.25, ease: "power1.out" });
          } else {
            gsap.to(node, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" });
          }
          io.unobserve(node);
        });
      },
      { threshold: 0.2 },
    );
    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, [phase, cycle]);

  const playIntro = () => {
    const intro = introRef.current;
    if (!intro) return;
    const words = intro.querySelectorAll(".intro-word");
    const cta = intro.querySelector(".intro-cta");
    gsap.set(intro, { opacity: 1 });
    gsap.set(words, { opacity: 0, y: reduced.current ? 0 : -8 });
    gsap.set(cta, { opacity: 0 });

    introTl.current?.kill();
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    if (reduced.current) {
      tl.to(cta, { opacity: 1, duration: 0.25 }, 0);
      tl.to(words, { opacity: 1, duration: 0.25 }, 0);
    } else {
      tl.to(cta, { opacity: 1, duration: 0.8 }, 0.2);
      tl.to(words, { opacity: 1, y: 0, duration: 0.5, stagger: 0.14 }, 0.4);
    }
    tl.timeScale(speed.current);
    introTl.current = tl;
  };

  const openInvite = () => {
    if (!ready || phase !== "intro") return;
    document.querySelector(".page")?.classList.remove("is-behind");
    setPhase("opening");
    introTl.current?.kill();

    const intro = introRef.current;
    const seal = intro?.querySelector(".intro-seal");
    const tl = gsap.timeline();

    if (reduced.current) {
      tl.to(intro, { opacity: 0, duration: 0.25, ease: "power1.out" });
      tl.add(() => revealScene(true), 0);
    } else {
      if (seal) {
        tl.to(seal, { scale: 0.96, duration: 0.1, ease: "power1.inOut" });
        tl.to(seal, { scale: 1, duration: 0.1, ease: "power1.inOut" });
      }
      tl.add(() => {
        const fade = gsap.timeline();
        fade.to(intro, { opacity: 0, duration: 0.6, ease: "power1.inOut" });
        fade.add(buildSceneTimeline(), 0);
        fade.timeScale(speed.current);
        openTl.current = fade;
        fade.eventCallback("onComplete", () => setPhase("open"));
      });
    }

    tl.timeScale(speed.current);
    if (reduced.current) {
      tl.eventCallback("onComplete", () => setPhase("open"));
    }
    openTl.current = tl;
  };

  const revealScene = (instant: boolean) => {
    const tl = buildSceneTimeline(instant);
    tl.timeScale(speed.current);
    openTl.current = tl;
  };

  const backToIntro = () => {
    introTl.current?.kill();
    openTl.current?.kill();
    window.scrollTo(0, 0);
    document.querySelectorAll<HTMLElement>(".reveal-late").forEach((node) => {
      node.dataset.shown = "0";
    });
    setPhase("intro");
    setCycle((value) => value + 1);
  };

  const debug = import.meta.env.DEV && new URLSearchParams(window.location.search).get("debug") === "1";

  return (
    <>
      {!ready ? <div className="loader" aria-hidden="true" /> : null}

      {phase !== "open" ? (
        <Intro key={cycle} ref={introRef} ready={ready} onOpen={openInvite} />
      ) : null}

      <main className={phase === "intro" ? "page is-behind" : "page"} aria-hidden={phase !== "open"}>
        <div className="column">
          <EnvelopeScene
            debugActions={
              debug
                ? {
                    onSlow: () => {
                      speed.current = 0.25;
                      introTl.current?.timeScale(0.25);
                      openTl.current?.timeScale(0.25);
                    },
                    onPause: () => {
                      introTl.current?.pause();
                      openTl.current?.pause();
                    },
                    onRewind: backToIntro,
                  }
                : undefined
            }
          />
          <Details />
          <Footer onBack={backToIntro} />
        </div>
      </main>
    </>
  );
}

function hideScene() {
  const reduced = prefersReducedMotion();
  if (config.useLayers) {
    gsap.set(".anim-heart", { opacity: 0, y: reduced ? 0 : 28 });
    gsap.set(".anim-frame", { opacity: 0, y: reduced ? 0 : 24 });
    gsap.set(".anim-flower", { opacity: 0, y: reduced ? 0 : 18 });
    gsap.set(".anim-bouquet", { opacity: 0 });
    gsap.set(".anim-heart-date", { opacity: 0 });
    gsap.set(".anim-seal", { opacity: 0, scale: reduced ? 1 : 1.06 });
  } else {
    gsap.set(".anim-full", { opacity: 0, y: reduced ? 0 : 24, scale: reduced ? 1 : 0.98 });
  }
  gsap.set(".anim-countdown", { opacity: 0 });
  gsap.set(".anim-button", { opacity: 0 });
  gsap.set(".reveal-late", { opacity: 0, y: reduced ? 0 : 12 });
  const lines = document.querySelectorAll(".wipe-line");
  if (reduced) {
    gsap.set(lines, { opacity: 0 });
  } else {
    gsap.set(lines, { opacity: 1, ...wipeMask });
  }
}

function buildSceneTimeline(instant = false) {
  const reduced = instant || prefersReducedMotion();
  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
  const fade = reduced ? 0.25 : undefined;

  if (config.useLayers) {
    if (reduced) {
      tl.to(".anim-heart, .anim-frame, .anim-flower, .anim-bouquet, .anim-seal", { opacity: 1, duration: fade }, 0);
      tl.to(".anim-heart-date", { opacity: 1, duration: fade }, 0);
    } else {
      tl.to(".anim-heart", { y: 0, opacity: 1, duration: 1.1 }, 0.1);
      tl.to(".anim-frame", { y: 0, opacity: 1, duration: 0.9 }, 0.25);
      tl.to(".anim-flower", { y: 0, opacity: 1, duration: 0.9 }, 0.3);
      tl.to(".anim-bouquet", { opacity: 1, duration: 0.8 }, 0.4);
      tl.to(".anim-heart-date", { opacity: 1, duration: 0.6 }, 0.6);
      tl.to(".anim-seal", { opacity: 1, scale: 1, duration: 0.6 }, 0.65);
    }
  } else if (reduced) {
    tl.to(".anim-full", { opacity: 1, duration: fade }, 0);
  } else {
    tl.to(".anim-full", { opacity: 1, y: 0, scale: 1, duration: 0.9 }, 0);
  }

  tl.to(".anim-countdown", { opacity: 1, duration: reduced ? 0.25 : 0.5 }, reduced ? 0 : 0.5);
  tl.to(".anim-button", { opacity: 1, duration: reduced ? 0.25 : 0.9 }, reduced ? 0 : 0.7);

  const lines = document.querySelectorAll(".wipe-line");
  if (reduced) {
    tl.to(lines, { opacity: 1, duration: 0.25 }, 0);
  } else {
    tl.to(
      lines,
      {
        maskPosition: "0% 0%",
        webkitMaskPosition: "0% 0%",
        duration: 0.8,
        stagger: 0.08,
        onComplete: () => clearWipe(lines),
      },
      0.7,
    );
  }

  return tl;
}
