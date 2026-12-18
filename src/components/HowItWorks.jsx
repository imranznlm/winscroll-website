import { useState } from "react";
import {
  AppWindow,
  ArrowRight,
  CircleCheck,
  Command,
  Download,
  Gauge,
  Layers,
  Mouse,
  ShieldCheck,
  SlidersHorizontal,
  Timer,
  Waves,
  Wind,
  Zap,
} from "lucide-react";
import { site } from "@/lib/site";

const BARS = [92, 84, 74, 64, 55, 47, 39, 32, 25, 19, 14, 10];

const STEPS = [
  {
    title: "Turn the wheel",
    tag: "Input",
    desc: "Each notch is caught before Windows acts on it and handed to WinScroll.",
    items: [
      { Icon: Mouse, text: "WinScroll catches each wheel notch" },
      { Icon: Command, text: "Ctrl and Alt pass straight through" },
      { Icon: Layers, text: "Works in every app, by default" },
    ],
    vis: (
      <div className="vis-panel">
        <span className="vis-tag">Wheel input</span>
        <div className="vis-wheel">
          <div className="vis-mouse" aria-hidden="true">
            <i />
          </div>
          <div className="vis-keys">
            <div className="vis-keyrow">
              <span className="vis-kbd">Plain wheel</span>
              <span>WinScroll</span>
            </div>
            <div className="vis-keyrow">
              <span className="vis-kbd">Ctrl + wheel</span>
              <span>Zoom</span>
            </div>
            <div className="vis-keyrow">
              <span className="vis-kbd">Alt + wheel</span>
              <span>App shortcut</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "It eases",
    tag: "Easing",
    desc: "Instead of a fixed jump, the page leaves with speed and slows frame by frame.",
    items: [
      { Icon: Timer, text: "About 60 small steps a second" },
      { Icon: Waves, text: "Glide length sets how long it coasts" },
      { Icon: Gauge, text: "Speed sets how far each notch goes" },
    ],
    vis: (
      <div className="vis-panel">
        <span className="vis-tag">Velocity, per frame</span>
        <div className="vis-bars" aria-hidden="true">
          {BARS.map((height, index) => (
            <i
              key={index}
              style={{
                height: `${height}%`,
                animationDelay: `${index * 0.065}s`,
              }}
            />
          ))}
        </div>
        <div className="vis-meta">
          <span className="vis-dot">Easing out</span>
          <span className="vis-tag">decay 0.82</span>
        </div>
      </div>
    ),
  },
  {
    title: "It settles",
    tag: "Rest",
    desc: "Every glide fades on its own curve and comes to rest right where it was headed.",
    items: [
      { Icon: CircleCheck, text: "Stops exactly where the glide ends" },
      { Icon: Wind, text: "Five feels, from Subtle to Snappy" },
      { Icon: SlidersHorizontal, text: "Tune decay and speed live" },
    ],
    vis: (
      <div className="vis-panel">
        <span className="vis-tag">One flick, eased</span>
        <svg
          className="vis-curve"
          viewBox="0 0 220 84"
          role="img"
          aria-label="A glide curve easing out to rest, compared with a sudden jump"
        >
          <path
            d="M8 74 H168"
            fill="none"
            stroke="rgba(7,26,49,0.22)"
            strokeWidth="1.5"
            strokeDasharray="3 5"
          />
          <path
            d="M8 72 C 44 72, 56 20, 122 15 C 164 12, 192 15, 212 14"
            fill="none"
            stroke="#2b63e6"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="8" cy="72" r="3.4" fill="#2b63e6" />
          <circle cx="212" cy="14" r="3.4" fill="#0a1a30" />
          <circle cx="168" cy="74" r="2.6" fill="#8e9cab" />
        </svg>
        <div className="vis-legend">
          <span>Notch</span>
          <span>Coasts</span>
          <span>Rest</span>
        </div>
      </div>
    ),
  },
  {
    title: "Make it yours",
    tag: "Tuning",
    desc: "Pick a preset, drag a slider, exclude an app. Everything applies as you scroll.",
    items: [
      { Icon: Zap, text: "Subtle, Balanced or Fast preset" },
      { Icon: AppWindow, text: "Exclude apps that should stay native" },
      { Icon: ShieldCheck, text: "Quit from the tray any time" },
    ],
    vis: (
      <div className="vis-panel">
        <div className="vis-presets" aria-hidden="true">
          <span>Subtle</span>
          <span className="is-on">Balanced</span>
          <span>Fast</span>
        </div>
        <div className="vis-list">
          <div>
            <span>figma.exe</span>
            <span className="st smooth">Gliding</span>
          </div>
          <div>
            <span>chrome.exe</span>
            <span className="st native">Native</span>
          </div>
          <div>
            <span>game.exe</span>
            <span className="st native">Native</span>
          </div>
        </div>
      </div>
    ),
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const current = STEPS[active];

  return (
    <section id="how" className="fs fs-how" aria-labelledby="how-title">
      <div className="sec-head center how-head">
        <span className="eyebrow">How it works</span>
        <h2 id="how-title" className="h2">
          What happens on every wheel notch
        </h2>
        <p className="lede">
          WinScroll sits quietly between your mouse and Windows. It catches
          each notch, eases the page along, and lets it settle on its own.
        </p>
        <div className="cta-row">
          <a
            className="btn btn-primary"
            href={site.download}
            target="_blank"
            rel="noreferrer"
          >
            <Download size={16} />
            Try it free for {site.pricing.trialDays} days
          </a>
        </div>
      </div>

      <div className="how-layout">
        <div className="how-nav" aria-label="How it works steps">
          {STEPS.map((step, index) => {
            const isActive = active === index;
            return (
              <button
                key={step.title}
                type="button"
                className={`how-nav-item ${isActive ? "is-active" : ""}`}
                aria-pressed={isActive}
                aria-controls="how-stage"
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <span className="how-nav-index" aria-hidden="true">
                  <span className="how-nav-num">0{index + 1}</span>
                </span>
                <span className="how-nav-body">
                  <span className="how-nav-title">{step.title}</span>
                  <span className="how-nav-tag">{step.tag}</span>
                </span>
                <span className="how-nav-arrow" aria-hidden="true">
                  <ArrowRight />
                </span>
              </button>
            );
          })}
        </div>

        <div className="how-stage" id="how-stage" aria-live="polite">
          <div className="how-stage-top">
            <div className="how-stage-label">
              <span className="how-stage-kicker">
                Step 0{active + 1} · {current.tag}
              </span>
              <h3 className="how-stage-title">{current.title}</h3>
              <p className="how-stage-desc">{current.desc}</p>
            </div>
            <div className="how-stage-visual" key={active}>
              <div className="how-stage-glow" aria-hidden="true" />
              {current.vis}
            </div>
          </div>

          <ul className="how-stage-list" key={`list-${active}`}>
            {current.items.map(({ Icon, text }) => (
              <li key={text} className="how-stage-item">
                <span className="how-stage-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="how-stage-text">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
