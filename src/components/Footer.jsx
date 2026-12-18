import { ArrowUp, Download, Github, Monitor } from "lucide-react";
import BrandMark from "./ui/BrandMark";
import { APP_MARKS } from "./TrustStrip";
import { site } from "@/lib/site";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how" },
      { label: "Feel it", href: "#feel" },
      { label: "The glide", href: "#glide" },
      { label: "Who it’s for", href: "#for" },
    ],
  },
  {
    title: "Get WinScroll",
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "Start free trial", href: site.download, external: true },
      { label: "Install", href: "#install" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: site.repo, external: true },
      { label: "Releases", href: `${site.repo}/releases`, external: true },
      {
        label: "Release notes",
        href: `${site.repo}/releases/latest`,
        external: true,
      },
      { label: "Report an issue", href: `${site.repo}/issues`, external: true },
    ],
  },
  {
    title: "Details",
    items: [
      "Windows 10 & 11 · x64",
      "One-time license",
      `Up to ${site.pricing.maxPcs} PCs`,
      `${site.pricing.refundDays}-day refunds`,
    ],
  },
];

export default function Footer() {
  const { trialDays, refundDays, maxPcs, symbol, price } = site.pricing;

  return (
    <footer className="foot">
      <div className="foot-card">
        <div className="foot-top">
          <div className="foot-say">
            <h2 className="foot-h">
              Your wheel, upgraded.
              <br />
              Try it free for {trialDays} days.
            </h2>
            <a className="foot-logo" href="#top" aria-label="WinScroll home">
              <BrandMark size={44} />
              WinScroll
            </a>
          </div>

          <div className="foot-cols">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.links
                    ? column.links.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            {...(link.external
                              ? { target: "_blank", rel: "noreferrer" }
                              : {})}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))
                    : column.items.map((item) => (
                        <li key={item}>
                          <span>{item}</span>
                        </li>
                      ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="foot-mid">
          <div>
            <p className="foot-mid-h">Get WinScroll</p>
            <div className="foot-icons">
              <a
                className="foot-ico"
                href={site.repo}
                target="_blank"
                rel="noreferrer"
                aria-label="WinScroll on GitHub"
              >
                <Github size={18} />
              </a>
              <a
                className="foot-ico"
                href={site.download}
                target="_blank"
                rel="noreferrer"
                aria-label="Download WinScroll"
              >
                <Download size={18} />
              </a>
              <a className="foot-ico" href="#top" aria-label="Back to top">
                <ArrowUp size={18} />
              </a>
            </div>
          </div>

          <a
            className="foot-tile"
            href={site.download}
            target="_blank"
            rel="noreferrer"
          >
            <Download size={15} aria-hidden="true" />
            <span>
              Free for {trialDays} days, then <b>{symbol}{price}</b> once
            </span>
          </a>

          <div className="foot-apps-wrap">
            <p className="foot-mid-h">Works with</p>
            <div className="foot-apps">
              {APP_MARKS.map(({ name, Icon }) => (
                <span
                  key={name}
                  className="foot-app"
                  role="img"
                  aria-label={name}
                  title={name}
                >
                  <Icon size={17} aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="foot-legal">
          <div className="foot-legal-l">
            <span>
              <Monitor size={15} aria-hidden="true" />
              Windows 10 &amp; 11 · x64
            </span>
            <span>One-time license</span>
            <span>Up to {maxPcs} PCs</span>
            <span>{refundDays}-day refunds</span>
          </div>
          <div className="foot-legal-r">
            <a
              href={`${site.repo}/releases`}
              target="_blank"
              rel="noreferrer"
            >
              Releases
            </a>
            <a href={site.repo} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="#top">
              Back to top
              <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="foot-fine">
          <span>© {new Date().getFullYear()} WinScroll</span>
          <span>Not affiliated with Apple Inc. or Microsoft Corporation</span>
          <span>
            <a
              href={`${site.repo}/releases/latest`}
              target="_blank"
              rel="noreferrer"
            >
              v{site.version} release notes
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
