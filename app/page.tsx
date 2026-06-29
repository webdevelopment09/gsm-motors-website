import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import Vehicles from "@/components/Vehicles";
import Booking from "@/components/Booking";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return <main>
    <Header />
    <Hero />
    <About />
    <Services />
    <Fleet />
    <Vehicles />
    <Booking />
    <Contact />
    <Footer />
  </main>;
}
