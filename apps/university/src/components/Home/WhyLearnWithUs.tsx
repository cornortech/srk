import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, BookOpen, ListChecks, Users } from "lucide-react";

// One short section in place of the former separate sales blocks. Every point
// describes something that exists on the site today, and the links keep the
// /learn pages reachable from the homepage.
const points = [
  {
    icon: Users,
    title: "Instructors named on every course",
    text: "Each course page shows who teaches it and their background.",
    to: "/learn/learn-from-experts",
    cta: "Meet the instructors",
  },
  {
    icon: ListChecks,
    title: "Module-by-module outlines",
    text: "Every course page lists its modules and lessons, so you can see what is covered before you decide.",
    to: "/learn/structured-learning",
    cta: "How courses are structured",
  },
  {
    icon: BookOpen,
    title: "Free guides, no account needed",
    text: "Read our step-by-step articles on design, video editing, digital marketing, AI tools and communication.",
    to: "/articles",
    cta: "Read the guides",
  },
  {
    icon: BadgeCheck,
    title: "Certificate and live sessions",
    text: "Plans include a course completion certificate (it is not a degree). Live sessions are part of selected plans.",
    to: "/learn/live-mentorship",
    cta: "About live sessions",
  },
];

const explore = [
  { to: "/free-resources", label: "Free tools and checklists" },
  { to: "/learn/why-srk-university", label: "About our approach" },
  { to: "/learn/uncover-essentials", label: "Course essentials" },
  { to: "/learn/exclusive-community", label: "The learning community" },
  { to: "/learn/achiever-community", label: "Community challenges" },
  { to: "/learn/milestone-journey", label: "Learning milestones" },
  { to: "/learn/seize-your-moment", label: "Why start now" },
  { to: "/learn/why-enroll", label: "What happens when you enroll" },
  { to: "/learn/choose-your-plan", label: "Compare what each plan includes" },
];

export default function WhyLearnWithUs() {
  return (
    <section aria-labelledby="why-learn" className="py-14 px-4 sm:px-8 bg-bgSecondary">
      <div className="max-w-6xl mx-auto">
        <h2 id="why-learn" className="text-3xl sm:text-4xl font-bold mb-3">
          Why Learn With SRK University
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-10">
          Practical, recorded courses and free guides, explained plainly.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {points.map(({ icon: Icon, title, text, to, cta }) => (
            <div key={title} className="flex flex-col border border-white/[0.07] bg-bgPrimary p-6">
              <Icon className="w-6 h-6 text-primary mb-3" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65 flex-1">{text}</p>
              <Link to={to} className="inline-flex items-center gap-2 mt-4 text-sm text-primary hover:underline">
                {cta} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <a
            href="#plans"
            className="inline-block rounded-lg border-4 border-[#b68938] px-6 py-3 font-bold text-[#b68938] transition-all duration-200 hover:border-transparent hover:bg-custom-gradient hover:text-bgPrimary"
          >
            See course plans
          </a>
        </div>

        <nav aria-label="More about learning here" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {explore.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-white/55 hover:text-primary hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
