import { createFileRoute } from "@tanstack/react-router";
import { BackToTop, BrandLoader, Footer, Header, Hero } from "@/components/portfolio";
import { AboutSection, CurriculumSection, EducationSection, InterestsSection, ProjectsSection, ServicesSection, SkillsSection } from "@/components/portfolio-sections";
import { ContactSection } from "@/components/portfolio-contact";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Muhammad Alhan — Frontend Web Developer & IT Student" },
      { name: "description", content: "Meet Muhammad Alhan, an aspiring IT professional and frontend web developer in Hyderabad, Pakistan. Explore his skills, projects, education, and get in touch." },
      { property: "og:title", content: "Muhammad Alhan — Think. Create. Innovate." },
      { property: "og:description", content: "A curious mind. A builder at heart. Discover Muhammad Alhan’s web development portfolio, projects, and journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground">Skip to content</a>
      <BrandLoader />
      <Header />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <ProjectsSection />
        <EducationSection />
        <InterestsSection />
        <CurriculumSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
