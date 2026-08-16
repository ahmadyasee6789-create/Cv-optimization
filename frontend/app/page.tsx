import Image from "next/image";
import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import HowItWorks from "@/components/Howitworks";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
export default function Home() {
  return (
    <>
  
    <Hero/>
    <HowItWorks/>
    <Features/>
    <Pricing/>
    <CTA/>
    </>
  );
}
