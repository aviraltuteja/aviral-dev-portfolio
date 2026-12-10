import { aboutThesis } from "@/lib/portfolio-data";

/** Closing statement on the about page. */
export default function Thesis(): React.ReactElement {
  return (
    <section className="border-y-2 border-sage bg-apricot/50 px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[92rem] text-center">
        <p className="mx-auto max-w-[46ch] font-display text-2xl leading-[1.28] tracking-tight text-sage md:text-4xl md:leading-[1.22]">
          {aboutThesis}
        </p>
      </div>
    </section>
  );
}
