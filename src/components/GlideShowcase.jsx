import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { site } from "@/lib/site";
import BrandMark from "./ui/BrandMark";

const FEELS = [
  {
    key: "subtle",
    name: "Subtle",
    desc: "Short, quiet glides for precise work.",
    decay: 0.68,
    speed: 0.9,
    tile: "#d9e5fb",
    caption: "Short and quiet. Good for code and spreadsheets.",
  },
  {
    key: "balanced",
    name: "Balanced",
    desc: "The default. Natural on any page.",
    decay: 0.82,
    speed: 1.2,
    tile: "#e4e0fb",
    caption: "The default. A natural, weighted glide.",
  },
  {
    key: "fast",
    name: "Fast",
    desc: "A longer coast for quick trips down.",
    decay: 0.9,
    speed: 1.6,
    tile: "#d2e6fa",
    caption: "Longer coast, quicker flicks.",
  },
  {
    key: "floaty",
    name: "Floaty",
    desc: "Maximum coast. Let the page drift.",
    decay: 0.95,
    speed: 1.1,
    tile: "#d6efe5",
    custom: true,
    caption: "Maximum coast. It just keeps drifting.",
  },
  {
    key: "snappy",
    name: "Snappy",
    desc: "Short and quick. Barely any glide.",
    decay: 0.62,
    speed: 2.0,
    tile: "#f7dce6",
    custom: true,
    caption: "Short and quick. Minimal glide.",
  },
];

const TONES = ["tone-a", "tone-b", "tone-c", "tone-d"];
const STRIP_ROWS = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  tone: TONES[index % TONES.length],
}));
const PITCH = 56;

export default function GlideShowcase() {
  const [active, setActive] = useState(1);
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const sheetRef = useRef(null);
  const gaugeRef = useRef(null);
  const feel = FEELS[active];

  useEffect(() => {
    const stage = stageRef.current;
    const sheet = sheetRef.current;
    const viewport = viewportRef.current;
    const gauge = gaugeRef.current;
    if (!stage || !sheet || sheet.children.length < STRIP_ROWS.length) return;

    const feelNow = FEELS[active];
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Same decay/speed mapping the app uses: k per second from per-frame decay.
    const k = -Math.log(feelNow.decay) * 60 * 0.36;
    const vel0 = 1400 * feelNow.speed;

    const rows = [...sheet.querySelectorAll(".gs-row")];
    const first = sheet.children[0];
    const second = sheet.children[STRIP_ROWS.length];
    const period = Math.max(1, second.offsetTop - first.offsetTop);

    let y = 0;
    let vel = 0;
    let raf = 0;
    let last = 0;
    let started = false;

    const paint = () => {
      sheet.style.transform = `translate3d(0, ${-y.toFixed(2)}px, 0)`;
      if (gauge) gauge.style.top = `${(y / period) * 100}%`;
      const vh = viewport?.clientHeight || 432;
      const idx =
        Math.floor(
          (((y + vh / 2 - first.offsetTop) % period) + period) % period / PITCH,
        ) % STRIP_ROWS.length;
      rows.forEach((row) => {
        row.classList.toggle("is-active", Number(row.dataset.i) === idx);
      });
    };

    const tick = (t) => {
      raf = 0;
      if (!last) last = t;
      const dt = Math.min(0.05, Math.max(0, (t - last) / 1000));
      last = t;

      y += vel * dt;
      vel *= Math.exp(-k * dt);
      y = ((y % period) + period) % period;

      paint();
      if (Math.abs(vel) > 2) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduce || started) return;
      started = true;
      vel = vel0;
      last = 0;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    if (reduce) {
      y = period * 0.12;
    }
    paint();

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (started) {
            if (!raf && Math.abs(vel) > 2) {
              last = 0;
              raf = requestAnimationFrame(tick);
            }
          } else {
            start();
          }
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.25 },
    );
    io.observe(stage);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [active]);

  return (
    <section id="glide" className="fs" aria-labelledby="glide-title">
      <div className="sec-head center">
        <span className="eyebrow">The glide</span>
        <h2 id="glide-title" className="h2">
          Five feels. One that&rsquo;s yours.
        </h2>
        <p className="lede">
          Every flick sends the page off with speed, then lets it coast to
          rest. Pick a feel and watch how far it travels.
        </p>
      </div>

      <div className="glide-grid">
        <div className="glide-stage" ref={stageRef}>
          <span className="pill-link glide-top">
            <BrandMark size={22} />
            Glide
          </span>
          <span className="glide-readout" aria-hidden="true">
            decay {feel.decay.toFixed(2)} Â· speed {feel.speed.toFixed(1)}Ã—
          </span>

          <div
            className="glide-viewport"
            ref={viewportRef}
            aria-hidden="true"
          >
            <div className="glide-sheet" ref={sheetRef}>
              {[0, 1].map((copy) =>
                STRIP_ROWS.map((row) => (
                  <div
                    className="gs-row"
                    key={`${copy}-${row.id}`}
                    data-i={row.id}
                  >
                    <span className={`gs-thumb ${row.tone}`} />
                    <div className="gs-lines">
                      <i />
                      <i />
                    </div>
                  </div>
                )),
              )}
            </div>
          </div>

          <div className="glide-gauge" aria-hidden="true">
            <span className="gg-cap">Top</span>
            <div className="gg-track">
              <span className="gg-thumb" ref={gaugeRef} />
            </div>
            <span className="gg-cap">Rest</span>
          </div>

          <div className="glide-caption" key={feel.key} aria-live="polite">
            <b>{feel.name}</b>
            <span>Â· {feel.caption}</span>
          </div>
        </div>

        <div
          className="glide-list"
          role="group"
          aria-label="Choose a glide feel"
        >
          {FEELS.map((item, index) => {
            const on = index === active;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={on}
                className={`glide-item ${on ? "is-on" : ""}`}
              >
                <span
                  className="gi-tile"
                  style={{ background: item.tile }}
                  aria-hidden="true"
                >
                  <BrandMark size={28} />
                </span>
                <span className="gi-b">
                  <b>
                    {item.name}
                    {item.custom ? (
                      <span className="gi-tag">Custom</span>
                    ) : null}
                  </b>
                  <small>{item.desc}</small>
                </span>
                <span className="gi-val">
                  {item.decay.toFixed(2)} Â· {item.speed.toFixed(1)}Ã—
                  <small>decay Â· speed</small>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="glide-foot">
        <Sparkles size={15} aria-hidden="true" />
        Each feel is just two sliders in the app.
        <a
          className="tlink"
          href={site.download}
          target="_blank"
          rel="noreferrer"
        >
          Tune your own
        </a>
      </p>
    </section>
  );
}
