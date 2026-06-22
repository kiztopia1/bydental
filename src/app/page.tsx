import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Credentials from "@/components/sections/Credentials";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Specialists from "@/components/sections/Specialists";
import Gallery from "@/components/sections/Gallery";
import GoogleReviews from "@/components/sections/GoogleReviews";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import BookingForm from "@/components/sections/BookingForm";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Credentials />
        <About />
        <Services />
        <Specialists />
        <Gallery />
        <GoogleReviews />
        <FAQ />
        <Contact />
        <BookingForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
