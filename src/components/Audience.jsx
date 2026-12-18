import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  MousePointer2,
  Pause,
  Play,
} from "lucide-react";
import { site } from "@/lib/site";

const AUTOPLAY_MS = 4500;
const SLOTS = ["c", "r1", "r2", "l2", "l1"];

function ArReader() {
  return (
    <>
      <div className="ar-sheet">
        <span className="ar-kicker">Design notes</span>
        <h4>Reading, without the ratchet.</h4>
        <i className="w-95" />
        <i className="w-90" />
        <i className="w-75" />
        <p className="ar-quote">Every notch lands softly and keeps going.</p>
        <i className="w-80" />
        <i className="w-95" />
        <i className="w-60" />
      </div>
      <span className="ar-chip">
        <MousePointer2 size={13} aria-hidden="true" />
        6,000 px in one flick
      </span>
    </>
  );
}

function AsSwitcher() {
  return (
    <>
      <div className="as-rows">
        <div className="as-pill">
          <span className="as-os">Before</span>
          <span className="as-line">
            <i />
          </span>
        </div>
        <span className="as-arrow" aria-hidden="true">
          <ArrowRight size={13} />
        </span>
        <div className="as-pill is-win">
          <span className="as-os">After</span>
          <div>
            <b>WinScroll glide</b>
            <small>Subtle · Balanced · Fast</small>
          </div>
          <span className="as-ok">On</span>
        </div>
      </div>
      <p className="as-note">same wheel, different feel</p>
    </>
  );
}

const SHEET_CELLS = Array.from({ length: 32 });
const ON_CELLS = [5, 13, 17, 21, 26];

function AaAnalyst() {
  return (
    <>
      <div className="aa-sheet">
        <div className="aa-top">
          <span>Q3 model.xlsx</span>
          <span>Rows 1–48</span>
        </div>
        <div className="aa-grid" aria-hidden="true">
          {SHEET_CELLS.map((_, index) => (
            <i
              key={index}
              className={
                index === 9
                  ? "is-accent"
                  : ON_CELLS.includes(index)
                    ? "is-on"
                    : undefined
              }
            />
          ))}
        </div>
        <div className="aa-foot">=SUM(B2:B48) → 48,210</div>
      </div>
      <span className="aa-chip">Columns glide, row stays put</span>
    </>
  );
}

function AbBuilder() {
  return (
    <>
      <div className="ab-canvas">
        <div className="ab-bar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="ab-blob" aria-hidden="true" />
        <div className="ab-card" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <code>decay 0.90 · 1.6×</code>
      </div>
      <span className="ab-chip">Canvas + code, same glide</span>
    </>
  );
}

function AeWindow({ front = false }) {
  return (
    <div className={`ae-win ${front ? "ae-front" : "ae-back"}`}>
      <div className="ae-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="ae-url">
          {front ? "mail.example/inbox" : "file:///Pictures"}
        </span>
      </div>
      {[0, 1, 2].map((row) => (
        <div className="ae-row" key={row} aria-hidden="true">
          <span className="ae-thumb" />
          <div>
            <b />
            <b className="s" />
          </div>
        </div>
      ))}
    </div>
  );
}

function AeEveryday() {
  return (
    <>
      <AeWindow />
      <AeWindow front />
      <span className="ae-chip">Works in every app</span>
    </>
  );
}

const AUDIENCE = [
  {
    title: "Long-page readers",
    body: "Docs, wikis and comment threads that go on forever scroll like a page you can toss.",
    line: "A flick carries you down the whole section.",
    chips: ["Docs", "Wikis", "Long reads"],
    art: "art-reader",
    Visual: ArReader,
  },
  {
    title: "Mac switchers",
    body: "The feel you missed from your MacBook, now on the Windows PC you already own.",
    line: "Windows, with the weight you were used to.",
    chips: ["Trackpads", "Free-spin wheels", "Notched wheels"],
    art: "art-switcher",
    Visual: AsSwitcher,
  },
  {
    title: "Analysts & spreadsheet people",
    body: "Wide sheets, long tables and dashboards. Glide across columns without losing your row.",
    line: "Numbers fly by; your row stays in view.",
    chips: ["Excel", "Dashboards", "BI tools"],
    art: "art-analyst",
    Visual: AaAnalyst,
  },
  {
    title: "Designers & developers",
    body: "Big Figma boards, long files and changelogs. Scroll the canvas or the code without losing the thread.",
    line: "One flick across the whole canvas.",
    chips: ["Figma", "VS Code", "Changelogs"],
    art: "art-builder",
    Visual: AbBuilder,
  },
  {
    title: "Everyday browsing",
    body: "Email, shopping, search results and the news. Every wheel you already own feels new.",
    line: "Nothing to learn. You just scroll.",
    chips: ["Browser", "Mail", "File Explorer"],
    art: "art-everyday",
    Visual: AeEveryday,
  },
];

export default function Audience() {
  const [active, setActive] = useState(0);
  const [pointerInside, setPointerInside] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const rootRef = useRef(null);
  const total = AUDIENCE.length;

  const playing =
    inView && !pointerInside && !focusInside && !stopped && !reduced;

  const go = (delta) => setActive((current) => (current + delta + total) % total);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [playing, active, total]);

  return (
    <section
      id="for"
      ref={rootRef}
      className="stories"
      aria-labelledby="for-title"
      data-playing={playing ? "true" : "false"}
      style={{ "--story-interval": `${AUTOPLAY_MS}ms` }}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPointerInside(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setPointerInside(false);
      }}
    >
      <div className="wrap">
        <div className="sec-head center stories-head">
          <span className="eyebrow">Who it&rsquo;s for</span>
          <h2 id="for-title" className="h2">
            Built for anyone who scrolls all day.
          </h2>
          <p className="lede">
            If you spend your day inside long pages, wide sheets or busy
            canvases, small friction adds up. WinScroll gives every wheel a
            little weight.
          </p>
        </div>

        <div
          className="story-stage"
          aria-roledescription="carousel"
          onFocusCapture={() => setFocusInside(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setFocusInside(false);
            }
          }}
        >
          {AUDIENCE.map((item, index) => {
            const slot = SLOTS[(index - active + total) % total];
            const isCenter = slot === "c";
            const hidden = slot === "h";
            const { Visual } = item;

            return (
              <article
                key={item.title}
                className="story"
                data-slot={slot}
                role={isCenter || hidden ? undefined : "button"}
                tabIndex={isCenter || hidden ? -1 : 0}
                aria-hidden={hidden || undefined}
                aria-label={
                  isCenter || hidden ? undefined : `Show ${item.title}`
                }
                aria-current={isCenter ? "true" : undefined}
                onClick={() => {
                  if (!isCenter && !hidden) setActive(index);
                }}
                onKeyDown={(event) => {
                  if (isCenter || hidden) return;
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActive(index);
                  }
                }}
              >
                <div className="story-photo">
                  <div className={`story-art ${item.art}`} aria-hidden="true">
                    <Visual />
                  </div>
                </div>

                <div className="story-text">
                  <h3>{item.title}</h3>
                  <p className="story-b">{item.body}</p>
                  <p className="story-line">{item.line}</p>
                  <div className="story-chips">
                    {item.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="story-ctrl">
          <button
            type="button"
            className="story-arrow"
            onClick={() => go(-1)}
            aria-label="Previous audience"
          >
            <ArrowLeft size={17} />
          </button>

          <div className="story-bars" role="group" aria-label="Audience slides">
            {AUDIENCE.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className={`story-bar ${index === active ? "is-on" : ""}`}
                onClick={() => setActive(index)}
                aria-label={`Show ${item.title}`}
                aria-pressed={index === active}
              >
                <i />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="story-arrow"
            onClick={() => go(1)}
            aria-label="Next audience"
          >
            <ArrowRight size={17} />
          </button>

          {!reduced ? (
            <button
              type="button"
              className="story-toggle"
              onClick={() => setStopped((value) => !value)}
              aria-label={
                stopped
                  ? "Resume automatic rotation"
                  : "Pause automatic rotation"
              }
              title={stopped ? "Resume auto-rotate" : "Pause auto-rotate"}
            >
              {stopped ? <Play size={14} /> : <Pause size={14} />}
            </button>
          ) : null}
        </div>

        <div className="stories-cta">
          <a
            className="btn btn-primary"
            href={site.download}
            target="_blank"
            rel="noreferrer"
          >
            <Download size={16} />
            Download for Windows
          </a>
          <p>
            Free for {site.pricing.trialDays} days · One-time license ·
            Windows 10 &amp; 11
          </p>
        </div>
      </div>
    </section>
  );
}
