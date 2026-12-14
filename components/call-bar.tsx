import { PhoneIcon } from "@/components/icons";
import { phone } from "@/lib/content";

/** Call and estimate buttons that stay at the bottom of the screen on phones. */
export function CallBar() {
  return (
    <div className="sticky bottom-0 z-10 grid grid-cols-[1fr_1.6fr] gap-2.5 border-t border-line bg-white px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden">
      <a href={phone.href} className="btn border-ink bg-white px-2">
        <PhoneIcon />
        Call
      </a>
      <a href="#estimate" className="btn btn-brand px-2">
        Get a free estimate
      </a>
    </div>
  );
}
