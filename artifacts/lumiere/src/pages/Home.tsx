import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Intro from "../components/Intro";
import Services from "../components/Services";
import Team from "../components/Team";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full bg-background text-foreground selection:bg-secondary selection:text-secondary-foreground">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Intro />
        <Services />
        <Team />
        <Gallery />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
