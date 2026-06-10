"use client";

import { Button } from "@/components/ui/button";
import Photo from "@/components/ui/Photo";
import Social from "@/components/ui/Social";
import Stats from "@/components/ui/Stats";
import { FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";

// other sections (make sure these files exist in app/sections/)
import Resume from "./sections/Resume";
import Work from "./sections/Work";
import Contact from "./sections/Contact";
import Service from "./sections/Service";

/* ========== Variants ========== */
const textVariant = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const photoVariant = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.2 } },
};

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      {/* ===== Home (this file IS the Home page) ===== */}
      <section
        id="home"
        className="w-full bg-[radial-gradient(circle_at_top_left,rgba(187,247,208,0.14),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.13),transparent_28%)] text-white py-10 sm:py-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-8 xl:gap-0 py-12 sm:py-16 xl:py-24 min-h-[calc(100vh-5rem)]">
            {/* Text */}
            <motion.div
              className="text-center xl:text-left order-2 xl:order-none max-w-xl w-full"
              initial="hidden"
              animate="visible"
              variants={textVariant}
            >
              <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm sm:text-base font-medium tracking-wide text-accent shadow-sm shadow-accent/10">
                Premium developer portfolio
              </span>
              <h1 className="mt-6 text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight tracking-tight mb-4 sm:mb-6">
                Hello, I&apos;m <br />
                <span className="text-accent">Isaac Ogba</span>
              </h1>
              <p className="mb-6 sm:mb-8 text-sm sm:text-base text-white/70 leading-relaxed px-4 sm:px-0">
                I design modern web experiences for startups, brands, and ambitious teams.
                Fast, polished, and built with the latest React and Tailwind tooling.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center xl:justify-start gap-4 sm:gap-5">
                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-accent/20 transition hover:bg-accent/90"
                >
                  View Work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm text-white transition hover:border-accent hover:text-accent"
                >
                  Let&apos;s Talk
                </a>
              </div>

              <div className="mt-8">
                <Social
                  containerStyles="flex gap-4 sm:gap-6 justify-center xl:justify-start"
                  iconStyles="flex justify-center items-center w-10 h-10 border border-white/10 rounded-full text-accent text-lg transition-all duration-300 hover:bg-accent hover:text-primary"
                />
              </div>
            </motion.div>

            {/* Photo */}
            <motion.div
              className="order-1 xl:order-none mb-6 sm:mb-8 xl:mb-0 flex justify-center xl:justify-end"
              initial="hidden"
              animate="visible"
              variants={photoVariant}
            >
              <Photo />
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative border-t border-white/10 mt-8 sm:mt-12 pt-8 sm:pt-12">
          <Stats />
        </div>
      </section>

      {/* ===== Other sections (single-page scroll) ===== */}
      <Service />
      <Resume />
      <Work />
      <Contact />
    </main>
  );
}
