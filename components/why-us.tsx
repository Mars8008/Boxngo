import Image from "next/image";
import { BrandName } from "@/components/brand-name";
import { reasons } from "@/lib/content";

export function WhyUs() {
  return (
    <section id="why" className="border-t border-line">
      <div className="wrap section-y flex flex-col gap-10 lg:gap-12">
        <h2 className="heading-2">
          Why choose <BrandName />?
        </h2>
        <ul className="grid gap-x-9 gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
          {reasons.map((reason) => (
            <li key={reason.title} className="flex items-center gap-4.5 sm:flex-col sm:items-start sm:gap-3">
              <Image src={reason.icon} alt="" sizes="128px" className="size-23 shrink-0 sm:size-32" />
              <div className="flex flex-col gap-2 sm:gap-2.5">
                <h3 className="text-[1.1875rem] leading-[1.28] font-semibold sm:text-[1.3125rem]">{reason.title}</h3>
                <p className="text-[0.9375rem] leading-[1.65] text-muted">{reason.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
