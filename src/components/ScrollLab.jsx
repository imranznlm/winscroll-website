import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  MousePointer2,
  RotateCcw,
  Zap,
} from "lucide-react";
import SiteLogo from "./ui/SiteLogo";

const PRESETS = {
  subtle: { label: "Subtle", decay: 0.7, speed: 0.9 },
  balanced: { label: "Balanced", decay: 0.84, speed: 1.2 },
  fast: { label: "Fast", decay: 0.92, speed: 1.6 },
};

const PAGES = [
  {
    id: "apple",
    tab: "Apple",
    title: "apple.com",
    href: "https://www.apple.com/",
    path: "/feel/live/apple.html",
    read: "6.0k px",
    blurb: "Product hero, huge type, video.",
  },
  {
    id: "espn",
    tab: "ESPN",
    title: "espn.com",
    href: "https://www.espn.com/",
    path: "/feel/live/espn.html",
    read: "7.3k px",
    blurb: "Headline-dense sports homepage.",
  },
  {
    id: "figma",
    tab: "Figma",
    title: "figma.com",
    href: "https://www.figma.com/whats-new/",
    path: "/feel/live/figma.html",
    read: "6.7k px",
    blurb: "Release notes, long-form text.",
  },
];

function ReaderFrame({ page, smooth, preset, apiRef }) {
  const frameRef = useRef(null);
  const barRef = useRef(null);
  const [ready, setReady] = useState(false);

  const post = useCallback((message) => {
    frameRef.current?.contentWindow?.postMessage(message, "*");
  }, []);

  useEffect(() => {
    apiRef.current = {
      flick: () => post({ type: "winscroll:flick" }),
      reset: () => post({ type: "winscroll:reset" }),
    };

    return () => {
      apiRef.current = null;
    };
  }, [apiRef, post]);

  useEffect(() => {
    const onMessage = (event) => {
      if (event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.type !== "winscroll:progress") return;
      const value = Math.min(1, Math.max(0, Number(event.data.value) || 0));
      if (barRef.current) {
        barRef.current.style.width = `${Math.max(2, value * 100)}%`;
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    post({
      type: "winscroll:config",
      decay: preset.decay,
      speed: preset.speed,
    });
  }, [ready, preset, post]);

  const src = smooth ? `${page.path}?smooth=1` : page.path;

  return (
    <div className={`lab-card ${smooth ? "is-smooth" : ""}`}>
      <div className="lab-head">
        <div className="lab-head-l">
          <span className="lab-ico" aria-hidden="true">
            {smooth ? <Zap size={15} /> : <MousePointer2 size={15} />}
          </span>
          <div className="lab-head-txt">
            <b>{smooth ? "WinScroll" : "Windows"}</b>
            <small>{smooth ? "inertia on" : "native wheel"}</small>
          </div>
        </div>

        <div className="lab-head-r">
          <span className="lab-badge">{smooth ? "Glide" : "Jump"}</span>
          <a
            href={page.path}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${page.title} in a new tab`}
            className="lab-open"
          >
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

      <div className="lab-frame-wrap">
        <iframe
          ref={frameRef}
          title={`${page.title} — ${smooth ? "WinScroll smooth" : "native"} scrolling demo`}
          src={src}
          loading="lazy"
          onLoad={() => setReady(true)}
          className="lab-frame"
        />

        {!ready ? (
          <div className="lab-loading" aria-hidden="true">
            Loading page…
          </div>
        ) : null}

        <div className="lab-hint" aria-hidden="true">
          <MousePointer2 size={11} />
          {smooth ? "Wheel me — then let go" : "Wheel me — one hard jump"}
        </div>
      </div>

      <div className="lab-foot">
        <span>
          {page.title} · {page.read}
        </span>
        <span>{smooth ? `decay ${preset.decay}` : "os scroll"}</span>
      </div>

      <div className="lab-bar" aria-hidden="true">
        <i ref={barRef} style={{ width: "2%" }} />
      </div>
    </div>
  );
}

export default function ScrollLab() {
  const [presetKey, setPresetKey] = useState("balanced");
  const [pageId, setPageId] = useState(PAGES[0].id);
  const nativeApi = useRef(null);
  const smoothApi = useRef(null);
  const preset = PRESETS[presetKey];
  const page = PAGES.find((item) => item.id === pageId) ?? PAGES[0];

  return (
    <section id="feel" className="fs" aria-labelledby="feel-title">
      <div className="sec-head center">
        <span className="eyebrow">Feel it</span>
        <h2 id="feel-title" className="h2">
          Same page. Two ways to scroll.
        </h2>
        <p className="lede">
          Pick a real site. Both cards load the exact same page — the left
          scrolls the way Windows ships it, the right scrolls with WinScroll.
          Scroll inside either one.
        </p>
      </div>

      <div className="lab-controls">
        <div className="lab-control-group">
          <p className="lab-controls-label" id="lab-site-label">
            Choose a live site
          </p>
          <div
            className="lab-picker"
            role="group"
            aria-labelledby="lab-site-label"
          >
            {PAGES.map((item) => {
              const selected = item.id === page.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPageId(item.id)}
                  aria-pressed={selected}
                  className={`lab-site ${selected ? "is-on" : ""}`}
                >
                  <span className="lab-site-tile" aria-hidden="true">
                    <SiteLogo id={item.id} />
                  </span>
                  <span className="lab-site-txt">
                    <span className="lab-site-top">
                      <b>{item.tab}</b>
                      <span className="lab-site-read">{item.read}</span>
                    </span>
                    <small>{item.blurb}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lab-control-group lab-control-group-preset">
          <p className="lab-controls-label" id="lab-preset-label">
            Glide
          </p>
          <div
            className="lab-presets"
            role="group"
            aria-labelledby="lab-preset-label"
          >
            {Object.entries(PRESETS).map(([key, value]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPresetKey(key)}
                aria-pressed={presetKey === key}
                className={`lab-preset ${presetKey === key ? "is-on" : ""}`}
              >
                {value.label}
              </button>
            ))}
          </div>
          <p className="lab-presets-note">Runs in the right card only.</p>
        </div>
      </div>

      <div className="lab-grid">
        <ReaderFrame
          key={`native-${page.id}`}
          page={page}
          preset={preset}
          apiRef={nativeApi}
        />
        <ReaderFrame
          key={`smooth-${page.id}`}
          page={page}
          smooth
          preset={preset}
          apiRef={smoothApi}
        />
      </div>

      <div className="lab-actions">
        <div className="lab-btns">
          <button
            type="button"
            onClick={() => {
              nativeApi.current?.flick();
              smoothApi.current?.flick();
            }}
            className="btn btn-primary btn-sm"
          >
            <Zap size={14} />
            Send a flick
          </button>
          <button
            type="button"
            onClick={() => {
              nativeApi.current?.reset();
              smoothApi.current?.reset();
            }}
            className="btn btn-line btn-sm"
          >
            <RotateCcw size={14} />
            Back to top
          </button>
        </div>
        <p className="lab-actions-note">
          <BookOpen size={15} />
          Every page is served from this site. Ctrl + wheel still zooms.
        </p>
      </div>
    </section>
  );
}
