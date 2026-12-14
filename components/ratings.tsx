import { GoogleLogo, StarIcon, YelpLogo } from "@/components/icons";
import { ratings } from "@/lib/content";

const logos = { Google: GoogleLogo, Yelp: YelpLogo };

export function Ratings() {
  return (
    <section aria-label="Ratings" className="wrap flex flex-col items-center justify-center gap-3.5 py-7 sm:flex-row sm:flex-wrap sm:gap-4">
      {ratings.map(({ site, score, count }) => {
        const Logo = logos[site];
        return (
          <div
            key={site}
            role="img"
            aria-label={`${site} rating ${score} out of 5, ${count} reviews`}
            className="flex w-full max-w-80 items-center gap-3.5 rounded-xl border border-line py-3.5 pr-5 pl-4.5 sm:w-64"
          >
            <Logo />
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <strong className="text-xl leading-tight font-semibold">{score}</strong>
                <span className="flex gap-0.5 text-star">
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon key={i} />
                  ))}
                </span>
              </div>
              <span className="text-[0.8125rem] text-muted">
                {count} reviews on {site}
              </span>
            </div>
          </div>
        );
      })}
      <span className="text-[0.8125rem] text-muted">Sample ratings</span>
    </section>
  );
}
