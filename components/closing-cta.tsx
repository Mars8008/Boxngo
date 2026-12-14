import { PhoneIcon } from "@/components/icons";
import { phone } from "@/lib/content";

export function ClosingCta() {
  return (
    <section className="border-t border-line">
      <div className="wrap section-y flex flex-col items-center gap-7 text-center">
        <h2 className="heading-2">Have a date in mind?</h2>
        <div className="flex w-full flex-col justify-center gap-3 max-sm:max-w-80 sm:flex-row">
          <a href="#estimate" className="btn btn-brand">
            Get a free estimate
          </a>
          <a href={phone.href} className="btn btn-quiet">
            <PhoneIcon />
            {phone.label}
          </a>
        </div>
      </div>
    </section>
  );
}
