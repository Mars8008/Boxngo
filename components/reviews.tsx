"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronIcon, PlayIcon } from "@/components/icons";
import { reviews } from "@/lib/content";

const arrow =
  "grid size-12 place-items-center rounded-full border border-ink transition-colors hover:bg-ink hover:text-white sm:size-13";

export function Reviews() {
  const track = useRef<HTMLUListElement>(null);

  function slide(direction: 1 | -1) {
    const list = track.current;
    const card = list?.querySelector("li");
    if (!list || !card) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: calm ? "auto" : "smooth" });
  }

  return (
    <section id="reviews" className="overflow-hidden bg-paper">
      <div className="wrap section-y flex flex-col gap-7 lg:gap-9">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="heading-2">What customers say</h2>
          <div className="flex gap-2.5">
            <button type="button" aria-label="Previous reviews" onClick={() => slide(-1)} className={arrow}>
              <ChevronIcon className="size-4.5 rotate-180" />
            </button>
            <button type="button" aria-label="More reviews" onClick={() => slide(1)} className={arrow}>
              <ChevronIcon className="size-4.5" />
            </button>
          </div>
        </div>

        {/* On small screens the row runs to the edge, so a cut-off card shows there is more. */}
        <ul
          ref={track}
          tabIndex={0}
          aria-label="Customer reviews"
          className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0"
        >
          {reviews.map((review, index) =>
            review.kind === "video" ? (
              <li key={index} className="w-[min(24.125rem,85%)] shrink-0 snap-start">
                <a
                  href={`https://www.youtube.com/watch?v=${review.youtubeId}`}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Watch on YouTube: ${review.title}, ${review.source}`}
                  className="flex h-85 flex-col overflow-hidden rounded-xl bg-white"
                >
                  <span className="relative block h-66">
                    <Image
                      src={review.image}
                      alt={review.alt}
                      sizes="(min-width: 30rem) 386px, 85vw"
                      className="h-66 w-full object-cover"
                      style={{ objectPosition: review.position }}
                    />
                    <PlayIcon className="absolute bottom-5 left-5 size-14" />
                  </span>
                  <span className="flex grow flex-col justify-center px-6 text-sm leading-[1.6] text-muted">
                    <strong className="font-semibold text-ink">{review.title}</strong>
                    {review.source}
                  </span>
                </a>
              </li>
            ) : (
              <li key={index} className="w-[min(21.25rem,85%)] shrink-0 snap-start">
                <figure className="flex h-85 flex-col justify-between gap-5 rounded-xl bg-white p-7 sm:p-8">
                  <blockquote className="text-lg leading-[1.55] font-medium">{review.text}</blockquote>
                  <figcaption className="text-sm leading-[1.6] text-muted">
                    <strong className="block font-semibold text-ink">{review.name}</strong>
                    {review.source}
                  </figcaption>
                </figure>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
