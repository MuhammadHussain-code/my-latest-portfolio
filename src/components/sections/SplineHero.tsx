import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiMail } from "react-icons/fi";

import { SplineScene } from "@/components/ui/spline";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";

const SCENE_URL = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

export function SplineHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="relative min-h-[560px] overflow-hidden border-white/15 bg-slate-950 text-slate-100">
          <Spotlight className="left-[-25%] top-[-38%]" fill="#93c5fd" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(14,165,233,0.14),transparent_48%),radial-gradient(circle_at_80%_80%,rgba(99,102,241,0.18),transparent_46%)]" />

          <div className="relative z-10 flex h-full flex-col md:flex-row">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex flex-1 flex-col justify-center px-6 py-10 sm:px-10 lg:px-14"
            >
              <span className="mb-5 inline-flex w-fit items-center rounded-full border border-sky-300/25 bg-sky-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-sky-200">
                Featured Experience
              </span>
              <h1 className="max-w-xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Building high-impact web apps with modern UI and performance-first engineering.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                I design and ship production React experiences with strong motion, clean architecture, and measurable product outcomes.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="/#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  View Projects
                  <FiArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-400 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                >
                  Contact
                  <FiMail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            <div className="relative flex-1 min-h-[340px] md:min-h-0">
              <div className="absolute inset-0 rounded-b-2xl md:rounded-l-none md:rounded-r-2xl border-t border-white/10 md:border-l md:border-t-0" />
              <SplineScene scene={SCENE_URL} className="h-full w-full" />
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
