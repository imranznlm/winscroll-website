import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  Download,
  Info,
  ShieldCheck,
  Star,
} from "lucide-react";
import BrandMark from "./ui/BrandMark";
import { site } from "@/lib/site";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("no clipboard");
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
      } catch {
        /* nothing else we can do */
      }
      document.body.removeChild(area);
    }

    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`copy-btn ${copied ? "is-done" : ""}`}
      aria-label="Copy the latest release link"
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function Install() {
  const { symbol, price, currency, trialDays, refundDays, maxPcs } = site.pricing;

  return (
    <section id="install" className="install" aria-labelledby="install-title">
      <div className="install-in">
        <span className="inst-mark" aria-hidden="true">
          <BrandMark size={72} />
        </span>

        <h2 id="install-title" className="h2">
          Ready for the glide?
        </h2>
        <p className="install-sub">
          Download the single .exe, run it, and your wheel glides in every app.
          Free for {trialDays} days.
        </p>

        <div className="inst-grid">
          <div className="ins-card">
            <span className="ins-kicker">
              <Download size={12} aria-hidden="true" />
              Free for {trialDays} days
            </span>
            <h3>Download for Windows</h3>
            <a
              className="btn btn-primary"
              href={site.download}
              target="_blank"
              rel="noreferrer"
            >
              <Download size={16} />
              Download v{site.version} · ~50 MB
            </a>
            <p>
              The build is unsigned for now, so SmartScreen may appear on first
              launch. Choose <strong>More info → Run anyway</strong>. Once is
              enough.
            </p>
            <ul className="ins-ticks">
              <li>
                <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                Windows 10 &amp; 11 · x64
              </li>
              <li>
                <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                One .exe · no installer
              </li>
              <li>
                <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                No account, no card
              </li>
            </ul>
          </div>

          <div className="ins-card">
            <span className="ins-kicker">
              <ShieldCheck size={12} aria-hidden="true" />
              Own it for life
            </span>
            <h3>Keep it after the trial</h3>
            <div className="ins-price">
              <strong>
                {symbol}
                {price}
              </strong>
              <span>one-time · {currency} · yours for life</span>
            </div>
            <ul className="ins-ticks">
              <li>
                <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                Every feature unlocked for {trialDays} days
              </li>
              <li>
                <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                One license covers up to {maxPcs} Windows PCs
              </li>
              <li>
                <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                All 1.x updates included
              </li>
              <li>
                <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                {refundDays}-day refund, no interrogation
              </li>
            </ul>
          </div>
        </div>

        <div className="inst-release">
          <p className="inst-release-cap">
            <Info size={13} aria-hidden="true" />
            Latest release · GitHub
          </p>
          <div className="codeblock">
            <code>{site.download}</code>
            <CopyButton text={site.download} />
          </div>
          <p className="inst-release-note">
            The installer, release notes and source all live in one place.
          </p>
        </div>

        <div className="install-foot">
          <p className="install-note">
            No key yet? The trial starts the moment you open the app.
          </p>
          <a
            className="btn-star-white"
            href={site.repo}
            target="_blank"
            rel="noreferrer"
          >
            <Star size={15} aria-hidden="true" />
            Star on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
