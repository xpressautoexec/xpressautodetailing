import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import AutoBreadcrumbs from "@/components/AutoBreadcrumbs";
import Footer from "@/components/Footer";
import QuoteSection from "@/components/site/QuoteSection";
import ServicePageHero from "@/components/ServicePageHero";
import AutoPackages from "@/components/AutoPackages";
import AddOnList from "@/components/AddOnList";
import WorkTruckPackage from "@/components/WorkTruckPackage";

import ServiceFAQ from "@/components/ServiceFAQ";
import GalleryCarousel from "@/components/GalleryCarousel";
import SEO, { buildServiceJsonLd, buildFAQJsonLd } from "@/components/SEO";
import GuaranteeStrip from "@/components/site/GuaranteeStrip";
import PackageCompare from "@/components/site/PackageCompare";
import XpressProcess from "@/components/site/XpressProcess";
import ClosingCTA from "@/components/site/ClosingCTA";
import { Section, SectionHeading } from "@/components/site/Section";
import HubBookingInline from "@/components/site/HubBookingInline";
import completeHero from "@/assets/jobs/hero-detailing.webp";
import WorkShowcase from "@/components/site/WorkShowcase";
import { AUTO_PACKAGES, MOBILE_FEE_FREE_KM, MOBILE_FEE_RANGE, PASS_MIN_DETAIL_DISCOUNT, PASS_MAX_DETAIL_DISCOUNT } from "@/data/pricing";
import QualityProducts from "@/components/site/QualityProducts";
import WorkMosaic from "@/components/site/WorkMosaic";
import { DETAILING_FEATURE } from "@/data/photos";

const DETAILING_SRCS = DETAILING_FEATURE.map((p) => p.src);

const detailingFAQs = [
  {
    q: "Do you need my water or power?",
    a: "No. Our vans carry their own water and power, so we can work in a driveway, parkade, storage lot or job site.",
  },
  {
    q: "How long does a detail take?",
    a: "Upkeep is about 45 minutes, Inside & Out 2.5–3 hours, Deep Clean & Seal 4–4.5 hours, and Showroom Reset is a full 8-hour day.",
  },
  {
    q: "Which package should I book?",
    a: "If the car is generally clean, book Inside & Out. If it hasn't been detailed in a year, or there are stains, salt or pet hair, book Deep Clean & Seal. If the paint is swirled and you want it protected, book Showroom Reset.",
  },
  {
    q: "Do I have to be there?",
    a: "No. Plenty of clients leave the keys and carry on with their day. We walk you through the finished vehicle whenever you're available.",
  },
  {
    q: "When do I pay?",
    a: "After the work is done and you've looked it over. Nothing up front, and changes are free up to 24 hours before.",
  },
];

const TAB_TARGETS: Record<string, string> = {
  interior: "packages",
  exterior: "packages",
  complete: "packages",
  "add-ons": "add-ons",
};

const Detailing = () => {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") ?? "";

  useEffect(() => {
    const targetId = TAB_TARGETS[tab];
    if (!targetId) return;
    const el = document.getElementById(targetId);
    if (!el) return;
    // Let the page paint before scrolling to the requested section.
    const raf = requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
    return () => cancelAnimationFrame(raf);
  }, [tab]);

  return (
  <PageTransition>
    <div className="min-h-screen bg-canvas">
      <SEO
        title="Car Detailing Calgary | Mobile Packages"
        description="Mobile car detailing in Calgary and area, from a 45-minute Upkeep to a full Showroom Reset. Published prices by vehicle size. We bring our own water and power."
        canonical="/detailing"
        jsonLd={[
          buildServiceJsonLd(
            "Car Detailing",
            "Mobile interior and exterior car detailing packages in Calgary and area.",
            "/detailing",
          ),
          buildFAQJsonLd(detailingFAQs),
        ]}
      />
      <Navbar />
      <AutoBreadcrumbs />
      <ServicePageHero
        eyebrow="Detailing"
        title="Mobile detailing, inside and out."
        subtitle={`${AUTO_PACKAGES.length} detailing packages priced by vehicle size: mobile detailing in Calgary, Airdrie and surrounding areas, done in your driveway, parkade or office lot with our own water and power.`}
        image={completeHero}
        bookHref="#packages"
        bookLabel="Choose a package"
      />
      <GuaranteeStrip />


      <Section id="packages">
        <AutoPackages
          heading="Detailing packages"
          intro={`Pick your vehicle size and the prices update. Prices are before tax. There is no mobile fee within ${MOBILE_FEE_FREE_KM} km of our Airdrie shop, then ${MOBILE_FEE_RANGE} by distance.`}
        />
        <PackageCompare />
      </Section>

      <GalleryCarousel
        title="Recent detailing work"
        lead={<WorkMosaic photos={DETAILING_FEATURE} label="Featured detailing work" />}
        exclude={DETAILING_SRCS}
      />

      <XpressProcess service="detailing" />

      <WorkTruckPackage />

      <Section id="add-ons">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <p className="eyebrow">Add-ons</p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.0] tracking-display text-ink sm:text-5xl">Add to any package.</h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ink-2">
              Add any of these to any package. Xpress Pass members take {PASS_MIN_DETAIL_DISCOUNT}–{PASS_MAX_DETAIL_DISCOUNT}% off every add-on.
            </p>
          </div>
          <AddOnList />
        </div>
      </Section>

      <Section id="book" tone="surface">
        <SectionHeading
          eyebrow="Book online"
          title="Pick a package and a time."
          intro="Choose your vehicle, package and add-ons, then an open time. You see the full price before you confirm."
        />
        <HubBookingInline source="detailing-inline" />
      </Section>

      <QuoteSection source="detailing" defaultVehicle="Car/SUV" title="Not sure which package?" intro="Tell us the vehicle and what it needs. Photos of the seats and carpets get you an exact price by text." />

      <ServiceFAQ title="Detailing questions" faqs={detailingFAQs} />
      <QualityProducts />

      <ClosingCTA body="Pick a package and a time. We come to your home, office or storage lot." bookHref="#packages" bookLabel="Choose a package" />

      <Footer />
    </div>
  </PageTransition>
  );
};

export default Detailing;
