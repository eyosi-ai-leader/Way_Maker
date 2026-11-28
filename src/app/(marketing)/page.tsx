import { Hero } from "@/features/marketing/components/hero";
import { Marquee } from "@/features/marketing/components/marquee";
import { About } from "@/features/marketing/components/about";
import { Consulting } from "@/features/marketing/components/consulting";
import { Resources } from "@/features/marketing/components/resources";
import { Hub } from "@/features/marketing/components/hub";
import { Approach } from "@/features/marketing/components/approach";
import { Partners } from "@/features/marketing/components/partners";
import { Contact } from "@/features/marketing/components/contact";

export default function HomePage() {
  return (
    <main id="top">
      <Hero />
      <Marquee />
      <About />
      <Consulting />
      <Resources />
      <Hub />
      <Approach />
      <Partners />
      <Contact />
    </main>
  );
}