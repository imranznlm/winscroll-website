import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Download,
  Lock,
  MoreHorizontal,
  MousePointer2,
  RotateCw,
  Star,
} from "lucide-react";
import BrandMark from "./ui/BrandMark";
import { site } from "@/lib/site";

const FEED = [
  {
    tone: "tone-a",
    letter: "A",
    title: "The quiet case for slower tools",
    sub: "Why the best software often feels like it is doing less, not more.",
    time: "09:41",
    read: "6 min",
  },
  {
    tone: "tone-b",
    letter: "B",
    title: "Designing for the hand, not the demo",
    sub: "Small physical details decide whether an interface feels calm or noisy.",
    time: "09:12",
    read: "4 min",
  },
  {
    tone: "tone-c",
    letter: "C",
    title: "What a wheel teaches about pacing",
    sub: "Every notch is a tiny promise about how far the page will travel.",
    time: "08:48",
    read: "5 min",
  },
  {
    tone: "tone-d",
    letter: "D",
    title: "Inbox zero is a motion problem",
    sub: "Reading lists move faster when scrolling stops fighting you.",
    time: "08:20",
    read: "3 min",
  },
  {
    tone: "tone-b",
    letter: "E",
    title: "The 60-frame habit",
    sub: "How small per-frame steps add up to a sense of weight.",
    time: "07:55",
    read: "7 min",
  },
  {
    tone: "tone-a",
    letter: "F",
    title: "Notes on friction",
    sub: "Where friction helps, where it hurts, and where to remove it.",
    time: "07:30",
    read: "5 min",
  },
  {
    tone: "tone-c",
    letter: "G",
    title: "A field guide to easing curves",
    sub: "Linear feels mechanical. Ease-out feels like momentum.",
    time: "07:02",
    read: "8 min",
  },
  {
    tone: "tone-d",
    letter: "H",
    title: "Why your trackpad ruined other computers",
    sub: "And why that feeling is mostly about inertia, not hardware.",
    time: "06:40",
    read: "4 min",
  },
  {
    tone: "tone-b",
    letter: "I",
    title: "Reading on screens, ten years later",
    sub: "Long-form layouts have quietly become the best they have ever been.",
    time: "06:12",
    read: "6 min",
  },
  {
    tone: "tone-a",
    letter: "J",
    title: "The art of the small default",
    sub: "Good defaults are opinions that hold up on the first try.",
    time: "05:48",
    read: "5 min",
  },
  {
    tone: "tone-c",
    letter: "K",
    title: "Motion is a form of manners",
    sub: "Interfaces that move well feel like they respect your time.",
    time: "05:20",
    read: "4 min",
  },
  {
    tone: "tone-d",
    letter: "L",
    title: "Links worth a slow scroll",
    sub: "Five essays on attention, tools and the craft of making software.",
    time: "04:56",
    read: "3 min",
  },
];

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-card">
        <div className="hero-copy">
          <span className="pill-link hero-pill">
            <span className="live-dot" aria-hidden="true" />
            WinScroll {site.version} · Windows 10 &amp; 11
          </span>

          <h1 id="hero-title" className="h1">
            Make every wheel notch a smooth <span className="hl">glide</span>.
          </h1>

          <p className="lede">
            Smooth, buttery scrolling for your Windows mouse wheel. No more
            laggy, stop-start jumps — every notch becomes a weighted glide that
            eases to a soft landing, in every app, with nothing to configure.
          </p>

          <div className="cta-row">
            <a
              className="btn btn-primary btn-lg"
              href={site.download}
              target="_blank"
              rel="noreferrer"
            >
              <Download size={17} />
              Download for Windows
            </a>
            <a className="btn btn-line btn-lg" href="#feel">
              Feel the glide
              <ArrowDown size={16} />
            </a>
          </div>

          <p className="hero-note">
            Free for {site.pricing.trialDays} days · One-time license · Windows
            10 &amp; 11
          </p>
        </div>

        <HeroDemo />
      </div>
    </section>
  );
}

function HeroDemo() {
  const wrapRef = useRef(null);
  const feedRef = useRef(null);
  const barRef = useRef(null);
  const posRef = useRef(null);
  const logRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const feed = feedRef.current;
    if (!wrap || !feed) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const items = logRef.current ? [...logRef.current.children] : [];
    const K = 2; // ease-out rate (1/s)
    const V0 = 580; // px/s impulse per auto-flick

    let period = Math.max(1, feed.scrollHeight / 2);
    let y = 0;
    let vel = 0;
    let raf = 0;
    let last = 0;
    let pauseUntil = 0;
    let inView = true;
    let phase = -1;

    const paint = () => {
      feed.style.transform = `translate3d(0, ${-y.toFixed(2)}px, 0)`;
      const p = Math.min(1, Math.max(0, y / period));
      if (barRef.current) {
        barRef.current.style.width = `${Math.max(4, p * 100)}%`;
      }
      if (posRef.current) posRef.current.textContent = `${Math.round(p * 100)}% read`;
    };

    const setPhase = (next) => {
      if (next === phase) return;
      phase = next;
      items.forEach((li, i) => {
        li.classList.toggle("done", next === 2 || i <= next);
        li.classList.toggle("now", next < 2 && i === next + 1);
      });
    };

    const tick = (t) => {
      raf = 0;
      if (!last) last = t;
      const dt = Math.min(0.05, Math.max(0, (t - last) / 1000));
      last = t;

      if (vel < 22) {
        if (!pauseUntil) pauseUntil = t + 650;
        else if (t >= pauseUntil) {
          vel = V0;
          pauseUntil = 0;
        }
      }

      y += vel * dt;
      vel *= Math.exp(-K * dt);
      if (y >= period) y %= period;

      paint();
      setPhase(vel > 420 ? 0 : vel > 45 ? 1 : 2);

      if (inView) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || reduce || !inView) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    if (reduce) {
      y = period * 0.14;
      paint();
      setPhase(2);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.12 },
    );
    io.observe(wrap);

    const ro = new ResizeObserver(() => {
      period = Math.max(1, feed.scrollHeight / 2);
      if (y >= period) y %= period;
      if (reduce) {
        y = period * 0.14;
        paint();
      }
    });
    ro.observe(feed);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <div className="demo-wrap" ref={wrapRef}>
      <div className="demo-win">
        <div className="demo-bar">
          <div className="demo-bar-l">
            <b>WinScroll</b>
            <span className="demo-sep" aria-hidden="true" />
            <span className="demo-crumb">Hero demo · a quiet feed</span>
          </div>
          <div className="demo-bar-r">
            <span className="demo-live">
              <i aria-hidden="true" />
              Live
            </span>
            <span className="demo-sep" aria-hidden="true" />
            <span className="demo-clock">Balanced · 1.2×</span>
          </div>
        </div>

        <div className="demo-body">
          <div className="demo-browser">
            <div className="demo-chrome" aria-hidden="true">
              <div className="demo-navbtns">
                <ArrowLeft size={13} />
                <ArrowRight size={13} />
                <RotateCw size={12} />
              </div>
              <div className="demo-url">
                <Lock size={10} />
                quietinterface.example/feed
              </div>
              <div className="demo-actions">
                <Star size={12} />
                <MoreHorizontal size={14} />
              </div>
            </div>

            <div className="demo-sitehead">
              <span className="demo-wordmark">The Quiet Interface</span>
              <div className="demo-site-nav" aria-hidden="true">
                <span>Latest</span>
                <span>Essays</span>
                <span>Notes</span>
                <span>About</span>
              </div>
            </div>

            <div
              className="demo-viewport"
              aria-label="Example article feed gliding smoothly"
            >
              <div className="demo-fade demo-fade-t" aria-hidden="true" />
              <div className="demo-fade demo-fade-b" aria-hidden="true" />
              <div className="demo-feed" ref={feedRef}>
                {[0, 1].map((copy) =>
                  FEED.map((row) => (
                    <div
                      className="demo-row"
                      key={`${copy}-${row.title}`}
                      aria-hidden={copy === 1 ? "true" : undefined}
                    >
                      <span className={`demo-thumb ${row.tone}`} aria-hidden="true">
                        {row.letter}
                      </span>
                      <div className="demo-row-b">
                        <b>{row.title}</b>
                        <span>{row.sub}</span>
                      </div>
                      <div className="demo-row-x">
                        <span>{row.time}</span>
                        <span>{row.read}</span>
                      </div>
                    </div>
                  )),
                )}
              </div>
            </div>

            <div className="demo-browser-foot">
              <span className="demo-foot-l">
                <MousePointer2 size={11} aria-hidden="true" />
                Auto-gliding
              </span>
              <div className="demo-progress" aria-hidden="true">
                <i ref={barRef} />
              </div>
              <span className="demo-foot-r" ref={posRef}>
                0% read
              </span>
            </div>
          </div>

          <aside className="demo-panel" aria-label="WinScroll panel preview">
            <div className="demo-panel-head">
              <BrandMark size={32} />
              <div>
                <b>WinScroll</b>
                <small>Balanced preset</small>
              </div>
              <span className="demo-live">
                <i aria-hidden="true" />
                On
              </span>
            </div>

            <div className="demo-presets" aria-hidden="true">
              <span>Subtle</span>
              <span className="is-on">Balanced</span>
              <span>Fast</span>
            </div>

            <div className="demo-mini">
              <div className="demo-mini-row">
                <span>Glide length</span>
                <b>Balanced</b>
              </div>
              <div className="demo-slider">
                <i style={{ width: "82%" }} />
              </div>
              <div className="demo-mini-row">
                <span>Speed</span>
                <b>1.2×</b>
              </div>
              <div className="demo-slider">
                <i style={{ width: "40%" }} />
              </div>
            </div>

            <p className="demo-log-t">Each notch runs the same steps.</p>

            <div className="demo-log-box">
              <div className="demo-log-row">
                <b>One wheel notch</b>
                <span className="demo-tag">Balanced</span>
              </div>
              <ol className="demo-log-list" ref={logRef}>
                <li className="done">Catch the wheel notch</li>
                <li>Ease out, frame by frame</li>
                <li>Come to rest</li>
              </ol>
            </div>
          </aside>
        </div>

        <div className="demo-cap">
          Example feed with made-up headlines. The page glides on its own — in
          your apps, one turn of the wheel does the same.
        </div>
      </div>
    </div>
  );
}
