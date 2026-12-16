import Hero from "@/features/hero/Hero";
import Footer from "@/components/Footer";
import Definition from "@/features/definition/Definition";
import Theorems from "@/features/theorems/Theorems";
import OpenProblems from "@/features/open-problems/OpenProblems";
import References from "@/features/references/References";
import { profile, references, skills } from "@/data/profile";
import { SITE_URL } from "@/config/site";

// Structured data so search engines know who the page is about.
// Only facts that are already on the page.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}/me.jpg`,
  description: profile.tagline,
  jobTitle: "Software Engineering Intern",
  worksFor: { "@type": "Organization", name: "Keenfinity Group" },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Fontys University of Applied Sciences",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Eindhoven",
    addressCountry: "NL",
  },
  knowsAbout: [...skills.Languages, ...skills["Machine learning"]],
  sameAs: references
    .filter((r) => r.label === "GitHub" || r.label === "LinkedIn")
    .map((r) => r.href),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Definition />
        <Theorems />
        <OpenProblems />
        <References />
      </main>
      <Footer />
    </>
  );
}
