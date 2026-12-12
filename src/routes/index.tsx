import { createFileRoute } from "@tanstack/react-router";

import { Contact, SiteFooter } from "@/components/portfolio/Contact";
import { Hero } from "@/components/portfolio/Hero";
import { About, Achievements, Education, Projects, Skills } from "@/components/portfolio/Sections";
import { SiteHeader } from "@/components/portfolio/SiteHeader";

const title = "Arooj Kashif — Cyber Security Student Portfolio";
const description =
  "Portfolio of Arooj Kashif, a first-semester BS Cyber Security student at Air University, Islamabad: skills in progress, projects and certifications.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
