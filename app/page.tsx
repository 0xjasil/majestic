import Header from "@/components/Header";
import HeaderScroll from "@/components/HeaderScroll";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import About from "@/components/About";
import Feed from "@/components/Feed";
import TheBrewery from "@/components/TheBrewery";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <HeaderScroll />
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Menu />
        <About />
        <Feed />
        <TheBrewery />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
