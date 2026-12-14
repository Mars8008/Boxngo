import { getImageProps } from "next/image";
import { EstimateForm } from "@/components/estimate-form";
import heroWide from "@/public/images/hero.jpg";
import heroClose from "@/public/images/hero-mobile.jpg";

const alt =
  "Moving day: a Box&Go truck with a sofa, dresser, lamp, plant and a hand truck of boxes ready to load";

export function Hero() {
  // Large screens get the wide picture, small ones a closer crop of the same scene.
  const common = { alt, sizes: "100vw", quality: 85 };
  const { props: wide } = getImageProps({ ...common, src: heroWide });
  const { props: close } = getImageProps({ ...common, src: heroClose, fetchPriority: "high", loading: "eager" });

  return (
    <section className="relative overflow-hidden bg-[#f9f9fb] lg:flex lg:min-h-[min(46vw,62rem)] lg:items-center">
      <div className="wrap relative z-10 pt-10 sm:pt-14 lg:py-14 nav:py-24">
        <div className="flex max-w-[35rem] flex-col gap-6 lg:max-w-[37vw] nav:max-w-[min(41vw,32.5rem)]">
          <h1 className="text-[clamp(2.375rem,1.6rem+3.2vw,4.0625rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-balance">
            Moving, light as a feather
          </h1>
          <p className="text-[1.0625rem] leading-[1.55] text-muted sm:text-lg">
            Local and long-distance moves, packing and storage across Virginia, Maryland and Washington DC.
          </p>
          <EstimateForm />
        </div>
      </div>
      <picture>
        <source media="(min-width: 64rem)" srcSet={wide.srcSet} sizes="100vw" />
        <img
          {...close}
          alt={alt}
          className="block h-auto w-full max-lg:mask-[linear-gradient(transparent,#000_22%)] lg:absolute lg:inset-0 lg:size-full lg:object-cover lg:object-right-bottom"
        />
      </picture>
    </section>
  );
}
