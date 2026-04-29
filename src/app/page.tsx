import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";
import Services from "@/components/Services";
import BoardCertified from "@/components/BoardCertified";
import Partners from "@/components/Partners";
import Approach from "@/components/Approach";
import Testimonials from "@/components/Testimonials";
import Offices from "@/components/Offices";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <TopBar />
      <Navbar />
      <Hero />
      <Newsletter />
      <Services />
      <BoardCertified />
      <Partners />
      <Approach />
      <Testimonials />
      <Offices />
      <Footer />
    </main>
  );
}
