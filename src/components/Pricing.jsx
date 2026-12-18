import {
  Activity,
  AppWindow,
  ArrowRight,
  Check,
  Command,
  Download,
  Minimize2,
  Package,
} from "lucide-react";
import BrandMark from "./ui/BrandMark";
import { site } from "@/lib/site";

const { pricing } = site;

const APPS = [
  "Chrome & Edge",
  "Explorer",
  "Office",
  "VS Code",
  "Terminal",
  "Figma",
  "Photoshop",
];

const BARS = [14, 24, 34, 46, 58, 70, 82, 92, 88, 78, 66, 54, 42, 32, 24, 16, 10, 6];

function FeatureChart() {
  return (
    <div className="feat-chart" aria-hidden="true">
      <div className="feat-chart-head">
        <span>Wheel input</span>
        <span>Time →</span>
      </div>
      <svg
        className="feat-chart-svg"
        viewBox="0 0 560 190"
        fill="none"
        focusable="false"
      >
        <defs>
          <linearGradient id="feat-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b63e6" stopOpacity="0.26" />
            <stop offset="1" stopColor="#2b63e6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[34, 74, 114, 154].map((y) => (
          <line
            key={y}
            x1="0"
            x2="560"
            y1={y}
            y2={y}
            stroke="rgba(10, 26, 48, 0.07)"
            strokeWidth="1"
          />
        ))}
        <path
          d="M0 154 H48 V138 H112 V118 H186 V94 H262 V68 H338 V44 H418 V24 H560"
          stroke="#e3365a"
          strokeOpacity="0.6"
          strokeWidth="1.6"
          strokeDasharray="5 5"
        />
        <path
          d="M0 154 C 46 154 82 150 132 134 C 188 116 232 76 312 48 C 386 22 468 16 560 14 L560 164 L0 164 Z"
          fill="url(#feat-area)"
        />
        <path
          d="M0 154 C 46 154 82 150 132 134 C 188 116 232 76 312 48 C 386 22 468 16 560 14"
          stroke="#2b63e6"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="554" cy="14" r="4.5" fill="#2b63e6" />
      </svg>
      <div className="feat-chart-legend">
        <span className="is-native">
          <i />
          Native
        </span>
        <span className="is-smooth">
          <i />
          WinScroll
        </span>
      </div>
    </div>
  );
}

export default function Pricing() {
  const { symbol, price, currency, trialDays, refundDays, maxPcs } = pricing;

  return (
    <section id="pricing" className="fs" aria-labelledby="pricing-title">
      <div className="sec-head center price-head">
        <span className="eyebrow">Features &amp; pricing</span>
        <h2 id="pricing-title" className="h2">
          Every feature. One tiny <span className="hl">price</span>.
        </h2>
        <p className="lede">
          Every wheel notch becomes a short, weighted glide in every app. No
          tiers, no add-ons — one tiny tray app, one payment, yours for life.
        </p>
      </div>

      <div className="price-panel">
        <div className="pp-deco" aria-hidden="true" />
        <div className="pp-main">
          <div className="pp-amount-block">
            <span className="pp-label">
              <BrandMark size={22} />
              Lifetime license
            </span>
            <p className="pp-amount">
              <span className="pp-cur">{symbol}</span>
              {price}
            </p>
            <p className="pp-sub">
              {currency} · pay once · yours for life
            </p>
          </div>

          <div className="pp-info">
            <p className="pp-pitch">
              Every feature unlocked from day one. No card, no account, no
              subscription.
            </p>
            <ul className="pp-list">
              <li>
                <i aria-hidden="true">
                  <Check size={12} strokeWidth={3} />
                </i>
                All 1.x updates included, free
              </li>
              <li>
                <i aria-hidden="true">
                  <Check size={12} strokeWidth={3} />
                </i>
                Up to {maxPcs} Windows PCs per license
              </li>
              <li>
                <i aria-hidden="true">
                  <Check size={12} strokeWidth={3} />
                </i>
                {refundDays}-day refund if it is not for you
              </li>
            </ul>
            <div className="pp-cta-row">
              <a
                className="btn btn-primary btn-lg pp-cta"
                href={site.download}
                target="_blank"
                rel="noreferrer"
              >
                <Download size={17} />
                Start {trialDays}-day free trial
                <ArrowRight size={16} />
              </a>
              <span className="pp-note">Tax calculated at checkout</span>
            </div>
          </div>
        </div>
      </div>

      <div className="feat-head">
        <div className="feat-head-copy">
          <span className="eyebrow">Inside the app</span>
          <h3 className="feat-h">Every feature, in every license.</h3>
        </div>
        <p className="feat-h-note">
          No tiers, no add-ons, no feature locks.
        </p>
      </div>

      <div className="feat-grid">
        <article className="feat-card feat-card-wide">
          <header className="feat-top">
            <span className="feat-kicker">System-wide</span>
            <span className="feat-num">01</span>
          </header>
          <h3 className="feat-title feat-title-lg">Every app that scrolls.</h3>
          <p className="feat-desc">
            WinScroll hooks the wheel at the operating-system level, so the
            glide follows you into browsers, File Explorer, Office, terminals
            and design tools. If it scrolls, it glides.
          </p>
          <FeatureChart />
          <ul className="feat-chips" aria-label="Apps that work with WinScroll">
            {APPS.map((app) => (
              <li key={app}>{app}</li>
            ))}
          </ul>
        </article>

        <article className="feat-card feat-card-accent">
          <header className="feat-top">
            <span className="feat-kicker feat-kicker-ico">
              <Activity size={13} aria-hidden="true" />
              Animator
            </span>
            <span className="feat-num">02</span>
          </header>
          <p className="feat-fps">
            <b>60</b>
            <span>fps</span>
          </p>
          <p className="feat-desc feat-desc-light">
            A dedicated animator eases every notch on its own frame loop, not a
            CSS guess.
          </p>
          <div className="feat-bars" aria-hidden="true">
            {BARS.map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
        </article>

        <article className="feat-card">
          <header className="feat-top">
            <span className="feat-ico" aria-hidden="true">
              <AppWindow size={17} />
            </span>
            <span className="feat-num">03</span>
          </header>
          <h3 className="feat-title">Per-app control.</h3>
          <p className="feat-desc">
            Keep native scrolling in games and tools that need it. Add a
            process once, or hover the window for three seconds.
          </p>
          <div className="feat-rows" aria-hidden="true">
            <div className="feat-row">
              <span className="feat-row-app">chrome</span>
              <span className="feat-row-state is-smooth">
                <i />
                smooth
              </span>
            </div>
            <div className="feat-row">
              <span className="feat-row-app">game.exe</span>
              <span className="feat-row-state is-native">
                <i />
                native
              </span>
            </div>
          </div>
        </article>

        <article className="feat-card">
          <header className="feat-top">
            <span className="feat-ico" aria-hidden="true">
              <Minimize2 size={17} />
            </span>
            <span className="feat-num">04</span>
          </header>
          <h3 className="feat-title">Tray-first. Out of the way.</h3>
          <p className="feat-desc">
            No window to manage. Settings sit in the tray until you need them,
            and Start with Windows is quietly there after every sign-in.
          </p>
          <div className="feat-menu" aria-hidden="true">
            <div className="feat-menu-item is-on">
              <Check size={13} strokeWidth={2.6} />
              Pause smooth scrolling
            </div>
            <div className="feat-menu-sep" />
            <div className="feat-menu-item">Settings…</div>
            <div className="feat-menu-item">Exit</div>
          </div>
        </article>

        <article className="feat-card">
          <header className="feat-top">
            <span className="feat-ico" aria-hidden="true">
              <Command size={17} />
            </span>
            <span className="feat-num">05</span>
          </header>
          <h3 className="feat-title">Modifiers pass through.</h3>
          <p className="feat-desc">
            Ctrl + wheel still zooms. Alt + wheel still pans. Only plain wheel
            input is ever touched.
          </p>
          <div className="feat-keys" aria-hidden="true">
            <div className="feat-keyrow">
              <kbd>Ctrl</kbd>
              <i>+</i>
              <kbd>Wheel</kbd>
              <span>Zoom</span>
            </div>
            <div className="feat-keyrow">
              <kbd>Alt</kbd>
              <i>+</i>
              <kbd>Wheel</kbd>
              <span>Pan</span>
            </div>
          </div>
        </article>

        <article className="feat-card">
          <header className="feat-top">
            <span className="feat-pill">One file</span>
            <span className="feat-num">06</span>
          </header>
          <h3 className="feat-title">No installer.</h3>
          <p className="feat-desc">
            A single ~50 MB .exe, self-contained with no runtime. Launch it
            and the tray icon appears.
          </p>
          <div className="feat-file" aria-hidden="true">
            <span className="feat-file-ico">
              <Package size={16} />
            </span>
            <span className="feat-file-name">WinScroll.exe</span>
            <span className="feat-file-size">50 MB</span>
          </div>
        </article>
      </div>

      <p className="price-foot">
        One global price in {currency} · tax calculated at checkout · WinScroll
        is an independent app, not affiliated with Microsoft.
      </p>
    </section>
  );
}
