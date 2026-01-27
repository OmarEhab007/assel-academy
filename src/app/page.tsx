import { HeroSection } from "@/components/home/hero-section";
import { ProgramCardsSection } from "@/components/home/program-cards-section";
import { UpcomingBootcampsSection } from "@/components/home/upcoming-bootcamps-section";
import { SatrSection } from "@/components/home/satr-section";
import { StatsSection } from "@/components/home/stats-section";
import { NewsSection } from "@/components/home/news-section";
import { AnnualReportSection } from "@/components/home/annual-report-section";
import { FaqSection } from "@/components/home/faq-section";
import { NewsletterSection } from "@/components/home/newsletter-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProgramCardsSection />
      <UpcomingBootcampsSection />
      <SatrSection />
      <StatsSection />
      <NewsSection />
      <AnnualReportSection />
      <FaqSection />
      <NewsletterSection />
    </>
  );
}
