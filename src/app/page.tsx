import { ContactCTA } from "@/components/ContactCTA";
import { ExperienceBand } from "@/components/ExperienceBand";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Hero } from "@/components/Hero";
import { TechnicalToolkit } from "@/components/TechnicalToolkit";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <ExperienceBand />
      <FeaturedProjects />
      <TechnicalToolkit />
      <ContactCTA />
    </main>
  );
}
