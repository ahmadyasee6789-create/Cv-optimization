import Image from "next/image";
import Hero from "@/components/Hero";
import Navbar from "@/components/layout/navbar";
import UploadSection from "@/components/upload/Uploadsection";
import Footer from "@/components/layout/footer";
export default function Home() {
  return (
    <>
    <Navbar/>
    <Hero/>
    <UploadSection/>
    <Footer/>
    </>
  );
}
