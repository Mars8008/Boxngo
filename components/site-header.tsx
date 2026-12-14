"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronIcon, MenuIcon, PhoneIcon } from "@/components/icons";
import { areas, menu, phone } from "@/lib/content";
import bird from "@/public/images/bird.png";
import name from "@/public/images/name.png";

type OpenMenu = "area" | "phone" | null;

export function SiteHeader() {
  const [open, setOpen] = useState<OpenMenu>(null);
  const header = useRef<HTMLElement>(null);
  const close = () => setOpen(null);
  const toggle = (menu: OpenMenu) => setOpen((now) => (now === menu ? null : menu));

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      header.current?.querySelector<HTMLElement>(`[aria-controls="${open}-menu"]`)?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={header} className="sticky top-0 z-20 bg-white">
      <div className="wrap flex min-h-[4.25rem] items-center justify-between gap-4 nav:min-h-[4.75rem]">
        <a href="#top" onClick={close} className="flex shrink-0 items-center gap-2 sm:gap-2.5" aria-label="Box&Go Moving home">
          <Image src={bird} alt="" sizes="54px" loading="eager" className="h-9 w-11 sm:h-11 sm:w-[3.375rem]" />
          <Image src={name} alt="" sizes="121px" loading="eager" className="h-[1.625rem] w-[6.5625rem] sm:h-[1.875rem] sm:w-[7.5625rem]" />
        </a>

        <nav aria-label="Main menu" className="hidden items-center gap-6.5 text-sm font-medium nav:flex">
          <div className="relative" onMouseLeave={() => open === "area" && close()}>
            <button
              type="button"
              aria-expanded={open === "area"}
              aria-controls="area-menu"
              onClick={() => toggle("area")}
              className="flex min-h-11 items-center gap-1.5 whitespace-nowrap hover:text-brand-dark"
            >
              Service area
              <ChevronIcon className={`size-3 transition-transform ${open === "area" ? "-rotate-90" : "rotate-90"}`} />
            </button>
            <div
              id="area-menu"
              hidden={open !== "area"}
              className="absolute top-11 -left-7 w-max rounded-xl border border-line bg-white px-7 pt-5 pb-6 shadow-menu"
            >
              <div className="grid grid-cols-[auto_auto_auto] gap-9">
                {areas.map((area) => (
                  <div key={area.name}>
                    <a
                      href="#area"
                      onClick={close}
                      className="flex min-h-10 items-center text-[0.9375rem] font-semibold hover:text-brand-dark"
                    >
                      {area.name}
                    </a>
                    <ul className={`grid gap-x-6 text-sm whitespace-nowrap font-normal text-muted ${area.cities.length > 5 ? "grid-cols-2" : ""}`}>
                      {area.cities.map((city) => (
                        <li key={city} className="py-1.5">
                          {city}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {menu.map((item) => (
            <a key={item.href} href={item.href} className="flex min-h-11 items-center whitespace-nowrap hover:text-brand-dark">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a href={phone.href} className="btn btn-quiet hidden min-h-11 gap-2 px-4 text-sm nav:inline-flex">
            <PhoneIcon />
            {phone.label}
          </a>
          <a href="#estimate" onClick={close} className="btn btn-brand hidden min-h-11 px-[1.125rem] text-sm md:inline-flex">
            Get a free estimate
          </a>
          <div className="-mr-[0.6875rem] flex items-center gap-0.5 nav:hidden">
            <a href={phone.href} aria-label={`Call ${phone.label}`} className="grid size-12 place-items-center text-brand">
              <PhoneIcon className="size-[1.5625rem]" />
            </a>
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={open === "phone"}
              aria-controls="phone-menu"
              onClick={() => toggle("phone")}
              className="grid size-12 place-items-center"
            >
              <MenuIcon open={open === "phone"} />
            </button>
          </div>
        </div>
      </div>

      <nav
        id="phone-menu"
        aria-label="Phone menu"
        hidden={open !== "phone"}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-line bg-white shadow-menu nav:hidden"
      >
        <div className="wrap flex flex-col py-3 text-[1.0625rem] font-medium">
          <details className="group">
            <summary className="flex min-h-12 items-center justify-between">
              Service area
              <ChevronIcon className="size-4 rotate-90 transition-transform group-open:-rotate-90" />
            </summary>
            <ul className="pb-2 pl-3.5">
              {areas.map((area) => (
                <li key={area.name}>
                  <a href="#area" onClick={close} className="flex min-h-11 items-center text-base font-normal text-muted">
                    {area.name}
                  </a>
                </li>
              ))}
            </ul>
          </details>
          {menu.map((item) => (
            <a key={item.href} href={item.href} onClick={close} className="flex min-h-12 items-center">
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
