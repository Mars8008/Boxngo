import Image from "next/image";
import { BrandName } from "@/components/brand-name";
import { story } from "@/lib/content";
import truck from "@/public/images/truck.jpg";

export function About() {
  return (
    <section id="about" className="bg-paper">
      <div className="wrap section-y flex flex-col gap-11 lg:gap-18">
        <div className="grid items-center gap-9 md:grid-cols-2 md:gap-10 lg:gap-16">
          <Image
            src={truck}
            alt="White Box&Go moving truck parked at a loading area, seen from the side"
            sizes="(min-width: 80rem) 34rem, (min-width: 48rem) 46vw, 92vw"
            placeholder="blur"
            className="aspect-3/2 w-full rounded-xl object-cover"
          />
          <div className="flex max-w-[50ch] flex-col gap-4.5 text-base leading-[1.65] text-muted lg:text-[1.0625rem]">
            <h2 className="heading-2 text-ink">
              About <BrandName />
            </h2>
            <p>
              Box&amp;Go started with one truck and two friends who had moved too many times themselves. Prices changed
              at the door, boxes went missing, and nobody knew when the truck would come.
            </p>
            <p>
              So we built a moving company around three promises: a price that stays the same, a label on every box, and
              a crew that shows up on time. Today we move homes and offices across Virginia, Maryland and Washington DC.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1.5">
            <h3 className="text-[1.4375rem] leading-[1.28] font-semibold">Our story so far</h3>
            <span className="text-[0.8125rem] text-muted">Sample story</span>
          </div>
          {/* A vertical line on phones, a horizontal one from tablets up. */}
          <ol className="grid border-brand-line max-sm:ml-1.75 max-sm:border-l-2 sm:grid-cols-2 sm:gap-y-6 lg:grid-cols-4">
            {story.map((item) => (
              <li
                key={item.year}
                className="relative flex flex-col gap-1.5 border-brand-line pb-8 pl-6 last:pb-0 sm:gap-2 sm:border-t-2 sm:pt-6.5 sm:pr-7 sm:pb-0 sm:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-2 size-3.5 rounded-full bg-brand ring-4 ring-paper sm:-top-2 sm:left-0"
                />
                <span className="text-[1.3125rem] leading-[1.28] font-semibold text-brand">{item.year}</span>
                <h4 className="text-[1.0625rem] leading-[1.3] font-semibold">{item.title}</h4>
                <p className="text-[0.9375rem] leading-[1.65] text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
