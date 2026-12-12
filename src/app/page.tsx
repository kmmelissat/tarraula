import { Motion } from "@/components/motion";
import { Hero } from "@/components/hero";
import { Testimonials } from "@/components/testimonials";
import { Projects } from "@/components/projects";
import { Process } from "@/components/process";
import { History } from "@/components/history";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Motion />
      <main>
        <Hero />

        <div data-hero-cover className="relative z-10">

        <Testimonials />

        <Projects />

        <Process />

        <History />

        <Cta />
        </div>
      </main>

      <Footer />
    </>
  );
}
