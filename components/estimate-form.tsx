"use client";

import { type FormEvent, useState } from "react";
import { HouseIcon, PinIcon } from "@/components/icons";
import { phone } from "@/lib/content";

const input =
  "min-h-14 w-full rounded-[0.625rem] border border-field bg-white py-2 pr-4 pl-12 text-base placeholder:text-muted";
const icon = "pointer-events-none absolute top-[1.125rem] left-4 size-5";

export function EstimateForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: send the two addresses to the estimate page or an API once it exists.
    setSent(true);
  }

  return (
    <form id="estimate" onSubmit={submit} className="flex scroll-mt-60 flex-col gap-2.5">
      <label className="relative block">
        <span className="sr-only">Moving from address</span>
        <HouseIcon className={icon} />
        <input name="from" required autoComplete="off" placeholder="Moving from address" className={input} />
      </label>
      <label className="relative block">
        <span className="sr-only">Moving to address</span>
        <PinIcon className={icon} />
        <input name="to" required autoComplete="off" placeholder="Moving to address" className={input} />
      </label>
      <button type="submit" className="btn btn-brand min-h-[3.625rem] text-base">
        Get a free estimate
      </button>
      <p role="status" className="text-[0.9375rem] leading-relaxed empty:hidden">
        {sent && (
          <>
            Online estimates are not open yet. Call{" "}
            <a href={phone.href} className="font-semibold whitespace-nowrap underline underline-offset-4">
              {phone.label}
            </a>{" "}
            and we’ll price this move with you.
          </>
        )}
      </p>
    </form>
  );
}
