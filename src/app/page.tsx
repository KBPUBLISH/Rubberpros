import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Intro } from "@/components/Intro";
import { Surfaces } from "@/components/Surfaces";
import { Benefits } from "@/components/Benefits";
import { Projects } from "@/components/Projects";
import { Designer } from "@/components/Designer";
import { Process } from "@/components/Process";
import { Testimonial } from "@/components/Testimonial";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Intro />
        <Surfaces />
        <Benefits />
        <Projects />
        <Designer />
        <Process />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
