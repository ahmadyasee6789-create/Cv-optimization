import Image from "next/image";
import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import UploadSection from "@/components/upload/Uploadsection";

export default function Home() {
  return (
    <>
  
    <Hero/>
    <UploadSection/>
    <CTA/>
    </>
  );
}
