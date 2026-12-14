import { PinIcon } from "@/components/icons";
import { areas } from "@/lib/content";

export function ServiceArea() {
  return (
    <section id="area" className="border-t border-line">
      <div className="wrap section-y flex flex-col gap-8 lg:gap-10">
        <div className="flex flex-col gap-3.5">
          <h2 className="heading-2">Where we move</h2>
          <p className="max-w-[52ch] leading-[1.65] text-muted">
            Homes and offices across the DMV. Going further? We also move long distance.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {areas.map((area) => (
            <div key={area.name} className="flex flex-col gap-4 rounded-xl border border-line px-5 py-6 sm:px-7 md:max-lg:first:col-span-2 md:max-lg:first:[&_ul]:columns-4">
              <h3 className="flex items-center gap-2.5 text-[1.3125rem] leading-[1.28] font-semibold">
                <PinIcon className="size-5.5 text-brand" />
                {area.name}
              </h3>
              <ul className="columns-2 gap-5 text-[0.9375rem] leading-[2.1] text-muted">
                {area.cities.map((city) => (
                  <li key={city}>{city}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
