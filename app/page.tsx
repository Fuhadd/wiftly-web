import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import GiftSomeone from "@/components/landing/GiftSomeone";
import MonthlyDraw from "@/components/landing/MonthlyDraw";
import Leaderboard from "@/components/landing/Leaderboard";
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
        <MonthlyDraw />
        <Leaderboard />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
