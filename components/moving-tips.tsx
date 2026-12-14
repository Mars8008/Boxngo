import Image from "next/image";
import { ChevronIcon } from "@/components/icons";
import { tips } from "@/lib/content";

export function MovingTips() {
  return (
    <section id="tips" className="wrap section-y grid items-start gap-8 lg:grid-cols-2 lg:gap-18">
      <div className="flex flex-col gap-3.5">
        <h2 className="heading-2">Moving tips</h2>
        <p className="max-w-[36ch] leading-[1.65] text-muted">Small things that make moving day shorter.</p>
      </div>
      <div className="divide-y divide-line overflow-hidden rounded-xl border border-line">
        {tips.map((tip) => (
          <details key={tip.title} className="group">
            <summary className="flex min-h-24 items-center gap-3 py-3.5 pr-4 pl-3 -outline-offset-2 sm:gap-4 sm:pr-5.5 sm:pl-3.5">
              <Image src={tip.icon} alt="" sizes="72px" className="size-15 shrink-0 sm:size-18" />
              <span className="flex min-w-0 grow flex-col gap-0.5">
                <span className="text-[1.0625rem] leading-[1.3] font-semibold sm:text-lg">{tip.title}</span>
                <span className="text-sm leading-normal text-muted">{tip.text}</span>
              </span>
              <ChevronIcon className="size-5 text-brand transition-transform group-open:rotate-90" />
            </summary>
            <p className="max-w-[56ch] px-5 pb-6 text-[0.9375rem] leading-[1.65] text-muted sm:pr-5.5 sm:pl-25.5">
              {tip.more}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
