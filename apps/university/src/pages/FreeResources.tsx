import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckSquare, Map } from "lucide-react";
import { useSEO } from "../lib/useSEO";

const resources = [
  {
    icon: CheckSquare,
    title: "Resume Checklist",
    text: "Go through contact details, summary, education, experience, skills, portfolio, layout and final checks, and tick off what is done. Your progress stays in your own browser.",
    to: "/free-resources/resume-checklist",
    cta: "Open the checklist",
  },
  {
    icon: Map,
    title: "Skill Learning Roadmap",
    text: "Answer three quick questions to see the courses that match your interest and starting point, the modules in each, a suggested order and a rough estimate of how many weeks the lessons take at your pace.",
    to: "/free-resources/skill-roadmap",
    cta: "Open the roadmap",
  },
  {
    icon: BookOpen,
    title: "Free Articles and Guides",
    text: "Step-by-step guides on design, video editing, digital marketing, AI tools, communication and study skills.",
    to: "/articles",
    cta: "Read the guides",
  },
];

export default function FreeResourcesPage() {
  useSEO({
    title: "Free Learning Resources | SRK University",
    description:
      "Free tools and guides from The SRK University: a student resume checklist, a skill learning roadmap and step-by-step articles. No account needed.",
    path: "/free-resources",
  });

  return (
    <div className="min-h-screen bg-bgPrimary text-white">
      <header className="px-6 pt-20 pb-10 border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-left">
          <p className="text-xs font-medium uppercase tracking-widest text-primary/70 mb-3">SRK University</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Free Learning Resources</h1>
          <p className="mt-4 max-w-2xl text-white/65 leading-relaxed">
            Everything on this page is free to use and works without an account. We add to it as we
            write new guides and tools.
          </p>
        </div>
      </header>

      <main className="px-6 py-12">
        <div className="max-w-4xl mx-auto grid gap-4 sm:grid-cols-1 text-left">
          {resources.map(({ icon: Icon, title, text, to, cta }) => (
            <section key={title} className="border border-white/[0.07] bg-bgSecondary p-6">
              <div className="flex items-start gap-4">
                <Icon className="w-7 h-7 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h2 className="text-xl font-semibold">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
                  <Link to={to} className="inline-flex items-center gap-2 mt-4 text-sm text-primary hover:underline">
                    {cta} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
