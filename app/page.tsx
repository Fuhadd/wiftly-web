import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import GiftSomeone from "@/components/landing/GiftSomeone";
import Money from "@/components/landing/Money";
import Faq from "@/components/landing/Faq";
import FinalCta from "@/components/landing/FinalCta";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <main>
        <Features />
        <HowItWorks />
        <GiftSomeone />
        <Money />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
