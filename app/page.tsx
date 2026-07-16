import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedResearch from "@/components/FeaturedResearch";
import Experience from "@/components/Experience";
import Publications from "@/components/Publications";
import Skills from "@/components/Skills";
import Contacts from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedResearch />
      <Experience />
      <Publications />
      <Skills />
      <Contacts />
      <Footer />
    </>
  );
}