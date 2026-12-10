import { ReactElement } from "react";
import SmoothScroll from "@/components/wrappers/lenis";
import Hero from "@/components/home/hero";
import Ticker from "@/components/home/ticker";
import InkFlood from "@/components/home/ink-flood";

import SelectedWork from "@/components/home/selected-work";
import PullQuote from "@/components/home/pull-quote";
import Footer from "@/components/redesign/footer";

/**
 * Redesigned home (REDESIGN.md). Reads paper → ink → paper: the hero and work
 * index sit on Warm Paper, separated by the sage ink flood.
 *
 * The pre-redesign composition is preserved at /v1.
 */
export default function Home(): ReactElement {
  return (
    <main className="theme-paper w-full bg-paper font-body text-sage">
      <SmoothScroll lerp={0.12} wheelMx={1}>
        <Hero />
        <Ticker />
        <InkFlood />

        <SelectedWork />
        <PullQuote />
        <Footer />
      </SmoothScroll>
    </main>
  );
}
