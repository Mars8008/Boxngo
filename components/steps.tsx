import { steps } from "@/lib/content";

export function Steps() {
  return (
    <section id="steps" className="border-t border-line">
      <div className="wrap section-y flex flex-col gap-10 lg:gap-12">
        <h2 className="heading-2">Four steps to your new place</h2>
        <ol className="grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-2.5 border-t border-line pt-5.5">
              <span className="text-[1.375rem] leading-[1.18] font-semibold text-brand">{index + 1}</span>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-[0.9375rem] leading-[1.65] text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
