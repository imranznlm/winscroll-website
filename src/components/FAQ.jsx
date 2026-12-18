import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import { faqs, site } from "@/lib/site";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="fs" aria-labelledby="faq-title">
      <div className="faq-grid">
        <div className="faq-side">
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title" className="h2">
            Questions, answered.
          </h2>
          <p className="lede">
            The short version, before you buy. Anything else, ask on GitHub.
          </p>
          <div className="faq-side-cta">
            <a
              className="btn btn-line btn-sm"
              href={`${site.repo}/issues`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} />
              Ask a question on GitHub
              <ArrowUpRight size={14} />
            </a>
            <p className="faq-side-trial">
              Or start the {site.pricing.trialDays}-day trial — no card, no
              account.
            </p>
          </div>
        </div>

        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div
                key={item.q}
                className={`faq-item ${isOpen ? "is-open" : ""}`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="faq-q"
                  >
                    <span>{item.q}</span>
                    <span className="faq-ico" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="faq-a"
                    >
                      <p className="faq-a-inner">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
