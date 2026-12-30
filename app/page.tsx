import About from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import { Providers } from "@/components/providers";
import Summary from "@/components/summary";
import Works from "@/components/works";

export default function Home() {
  return (
    <Providers>
      <Navbar />
      <Hero />
      <Summary />
      <About />
      <Works />
      <Contact />
      <Footer />
    </Providers>
  );
}
