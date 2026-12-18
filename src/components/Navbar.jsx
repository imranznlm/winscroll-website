import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Menu,
  Star,
  X,
} from "lucide-react";
import BrandMark from "./ui/BrandMark";
import { navLinks, site } from "@/lib/site";

const SECTION_IDS = navLinks.map((link) => link.href.replace("#", ""));

function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.15, 0.4, 0.75] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Navbar() {
  const [bar, setBar] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    root.classList.add("scroll-locked");

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    const onResize = () => {
      if (window.innerWidth > 1080) setOpen(false);
    };
    window.addEventListener("resize", onResize);

    return () => {
      root.classList.remove("scroll-locked");
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      {bar && !open ? (
        <div className="ltb" role="region" aria-label="Announcement">
          <a className="ltb-a" href="#pricing">
            <span className="ltb-tag">New</span>
            <b>WinScroll {site.version}</b>
            <span className="ltb-dot" aria-hidden="true" />
            <span>
              Free for {site.pricing.trialDays} days
              <span className="ltb-hide-sm">
                {" "}
                — then one payment, yours for life
              </span>
            </span>
            <ArrowRight size={14} className="ltb-arr" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="ltb-x"
            onClick={() => setBar(false)}
            aria-label="Dismiss announcement"
          >
            <X size={15} />
          </button>
        </div>
      ) : null}

      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <nav aria-label="Primary" className="nav-in">
          <a className="brand" href="#top" aria-label="WinScroll home">
            <BrandMark size={34} />
            WinScroll
          </a>

          <div className="nav-links">
            {navLinks.map((link) => {
              const isActive = active === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="nav-cta">
            <a
              className="btn btn-line btn-sm btn-star"
              href={site.repo}
              target="_blank"
              rel="noreferrer"
            >
              <Star size={15} />
              GitHub
            </a>
            <a
              className="btn btn-primary btn-sm"
              href={site.download}
              target="_blank"
              rel="noreferrer"
            >
              <Download size={15} />
              Download
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="nav-burger"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mnav"
          >
            <div className="mnav-list">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 + index * 0.045 }}
                >
                  <span>
                    <span className="mnav-idx">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {link.label}
                  </span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </motion.a>
              ))}
            </div>

            <div className="mnav-foot">
              <a
                href={site.download}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-block"
                onClick={() => setOpen(false)}
              >
                <Download size={16} />
                Download for Windows
              </a>
              <p>
                Free for {site.pricing.trialDays} days · One-time license ·
                Windows 10 &amp; 11
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
