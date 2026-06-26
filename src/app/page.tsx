import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import WhyChooseUs from "@/components/WhyChooseUs";
import TrustProjects from "@/components/TrustProjects";
import Network from "@/components/Network";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative flex flex-col w-full flex-grow">
        <Hero />
        <About />
        <Products />
        <WhyChooseUs />
        <TrustProjects />
        <Network />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
