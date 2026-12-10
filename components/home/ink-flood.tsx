"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,

} from "framer-motion";

const LINE_ONE = "Jack of all trades, master of none.";
const LINE_TWO = "Oftentimes better than master of one.";

/**
 * The one experimental moment on this page (REDESIGN.md §6): sage ink floods
 * the paper from the bottom as you scroll, and the type inverts exactly at the
 * ink line. Two identical copies of the text are stacked — the lower one in
 * paper ink, clipped to whatever the flood has already covered.
 */
export default function InkFlood(): React.ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const flood = useTransform(scrollYProgress, [0.12, 0.68], [0, 100], {
    clamp: true,
  });
  const floodScale = useTransform(flood, [0, 100], [0, 1]);

  // The flood rises from the bottom, so the inverted copy is revealed by
  // clipping away everything above the ink line.
  const inverted = useTransform(flood, (v) => 100 - v);
  const invertedClip = useMotionTemplate`inset(${inverted}% 0% 0% 0%)`;

  return (
    <section ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-paper">
        {/* The ink */}
        <motion.div
          aria-hidden
          style={{ scaleY: floodScale }}
          className="absolute inset-0 origin-bottom bg-sage"
        />

        <Copy tone="sage" />

        <motion.div
          aria-hidden
          style={{ clipPath: invertedClip, WebkitClipPath: invertedClip }}
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <Copy tone="paper" />
        </motion.div>
      </div>
    </section>
  );
}

function Copy({
  tone,
}: {
  tone: "sage" | "paper";
}): React.ReactElement {

  const isSage = tone === "sage";

  return (
    <div
      className={`relative z-10 w-full max-w-[92rem] px-6 text-center font-display tracking-tight md:px-12 ${
        isSage ? "text-sage" : "text-paper"
      }`}>
      <p
        className={`font-body text-xs uppercase tracking-[0.18em] ${
          isSage ? "text-terracotta" : "text-apricot"
        }`}>
        The working theory
      </p>

      <p className="mt-8 text-[2.25rem] leading-[1.05] md:text-6xl xl:text-7xl">
        {LINE_ONE}
      </p>

      <p className="mt-4 text-[2.25rem] leading-[1.05] text-paper md:text-6xl xl:text-7xl">
        {LINE_TWO}
      </p>
    </div>
  );
}

