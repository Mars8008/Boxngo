import Image from "next/image";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="wrap section-y">
      <h2 className="heading-2 pb-8 lg:pb-10">Pick what you need</h2>
      <ul className="grid md:grid-cols-2 md:gap-x-10 lg:gap-x-18">
        {services.map((service) => (
          <li key={service.title} className="flex flex-col items-start gap-3 border-t border-line py-6 sm:py-7.5">
            <div className="flex items-center gap-4 sm:gap-5">
              <Image src={service.icon} alt="" sizes="104px" className="size-21 shrink-0 sm:size-26" />
              <h3 className="text-xl leading-[1.28] font-semibold sm:text-[1.4375rem]">{service.title}</h3>
            </div>
            <p className="max-w-[46ch] leading-[1.65] text-muted">{service.text}</p>
            <details className="group">
              <summary className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold underline underline-offset-4 hover:text-brand-dark">
                <span className="group-open:hidden">Learn more</span>
                <span className="hidden group-open:inline">Show less</span>
                <span className="sr-only"> about {service.title}</span>
              </summary>
              <p className="max-w-[46ch] pb-2 leading-[1.65] text-muted">{service.more}</p>
              <a
                href="#estimate"
                className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold underline underline-offset-4 hover:text-brand-dark"
              >
                Get a price for this
              </a>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
