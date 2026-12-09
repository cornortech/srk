import { Link } from "react-router-dom";
import { ArrowRight, CheckSquare, Map } from "lucide-react";

const tools = [
  {
    icon: CheckSquare,
    title: "Student Resume Checklist",
    text: "Tick through contact details, summary, education, experience, skills, portfolio, layout and final checks before you send a resume or share your work.",
    to: "/free-resources/resume-checklist",
  },
  {
    icon: Map,
    title: "Skill Learning Roadmap",
    text: "Answer three quick questions and see what each matching course covers module by module, a suggested order and a rough study-time estimate.",
    to: "/free-resources/skill-roadmap",
  },
];

export default function FreeToolsSection() {
  return (
    <section aria-labelledby="free-tools" className="py-12 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <p className="text-primary">FREE RESOURCES</p>
        <h2 id="free-tools" className="text-4xl font-bold mb-3 text-center">
          Free Public Tools &amp; Study Resources
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-gray-400">
          Open to everyone and free to use. No account or sign-up needed.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          {tools.map(({ icon: Icon, title, text, to }) => (
            <article key={title} className="flex flex-col bg-bgSecondary border border-white/[0.07] p-6">
              <Icon className="w-6 h-6 text-primary mb-3" aria-hidden="true" />
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65 flex-1">{text}</p>
              <Link to={to} className="inline-flex items-center gap-2 mt-4 text-sm text-primary hover:underline">
                Open the tool <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm">
          <Link to="/free-resources" className="text-primary hover:underline">
            See all free resources
          </Link>
        </p>
      </div>
    </section>
  );
}
