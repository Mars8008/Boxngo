import { About } from "@/components/about";
import { CallBar } from "@/components/call-bar";
import { ClosingCta } from "@/components/closing-cta";
import { Hero } from "@/components/hero";
import { MovingTips } from "@/components/moving-tips";
import { Ratings } from "@/components/ratings";
import { Reviews } from "@/components/reviews";
import { ServiceArea } from "@/components/service-area";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Steps } from "@/components/steps";
import { WhyUs } from "@/components/why-us";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Ratings />
        <WhyUs />
        <About />
        <Services />
        <Steps />
        <ServiceArea />
        <Reviews />
        <MovingTips />
        <ClosingCta />
      </main>
      <SiteFooter />
      <CallBar />
    </>
  );
}
