import { useState } from "react";
import { Link } from "react-router-dom";
import { useSEO } from "../lib/useSEO";
import { Courses } from "../Data/CourseData";
import { allArticles } from "../data/articles";

type Course = (typeof Courses)[number];

const minutesLabel = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`);

// Which free guides sit next to which course (article topic slugs).
const topicFor: Record<string, string> = {
  "1": "premiere-pro",
  "2": "photoshop",
  "3": "digital-marketing",
  "5": "graphic-design",
  "7": "after-effects",
  "9": "communication",
};

// Suggested order inside each interest area (course ids from CourseData).
const paths = [
  { title: "Design", note: "Start with the basics of design, then learn the tool.", ids: ["5", "2"] },
  { title: "Video and motion", note: "Learn to edit first, then add animation.", ids: ["1", "7"] },
  { title: "Marketing", note: "One course covering the main channels.", ids: ["3"] },
  { title: "Communication", note: "The foundations of how people exchange ideas.", ids: ["9"] },
];

const available = (id: string) =>
  Courses.find((c) => c.id === id && !c.comingSoon && "videoMinutes" in c) as
    | (Course & { videoMinutes: number; lessonCount: number })
    | undefined;

export default function SkillRoadmapPage() {
  useSEO({
    title: "Skill Learning Roadmap | SRK University",
    description:
      "A free roadmap of the modules in each SRK University course, a suggested order for design, video, marketing and communication, and an estimate of study time. No account needed.",
    path: "/free-resources/skill-roadmap",
  });

  const [hours, setHours] = useState(3);
  const [interest, setInterest] = useState<string>("all");
  const [experience, setExperience] = useState<"new" | "some">("new");
  const perWeek = Number.isFinite(hours) && hours > 0 ? hours : 1;
  const shownPaths = interest === "all" ? paths : paths.filter((p) => p.title === interest);

  return (
    <div className="min-h-screen bg-bgPrimary text-white">
      <header className="px-6 pt-20 pb-10 border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-left">
          <p className="text-xs font-medium uppercase tracking-widest text-primary/70 mb-3">Free resource</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Skill Learning Roadmap</h1>
          <p className="mt-4 max-w-2xl text-white/65 leading-relaxed">
            Pick an interest area, see the modules in each course and get a rough idea of how long the
            recorded lessons take. The times count lesson video only. Practice takes extra time, so
            plan for more than the estimate.
          </p>

          <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()} aria-label="Roadmap quiz">
            <fieldset>
              <legend className="text-sm font-semibold text-white">1. What would you like to learn?</legend>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
                {[{ title: "all", label: "Show everything" }, ...paths.map((p) => ({ title: p.title, label: p.title }))].map((o) => (
                  <label key={o.title} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="interest"
                      checked={interest === o.title}
                      onChange={() => setInterest(o.title)}
                      className="accent-[#b68938]"
                    />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-semibold text-white">2. Where are you starting from?</legend>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="experience" checked={experience === "new"} onChange={() => setExperience("new")} className="accent-[#b68938]" />
                  I am new to this
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="experience" checked={experience === "some"} onChange={() => setExperience("some")} className="accent-[#b68938]" />
                  I know the basics already
                </label>
              </div>
            </fieldset>

            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="hours" className="text-sm font-semibold text-white">
                3. Hours I can study each week:
              </label>
              <input
                id="hours"
                type="number"
                min={1}
                max={40}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-20 rounded border border-white/20 bg-bgSecondary px-3 py-2 text-white"
              />
            </div>
          </form>
        </div>
      </header>

      <main className="px-6 py-10">
        <div className="max-w-4xl mx-auto text-left space-y-12">
          {shownPaths.map((path) => (
            <section key={path.title} aria-labelledby={`path-${path.title}`}>
              <h2 id={`path-${path.title}`} className="text-2xl font-semibold">
                {path.title}
              </h2>
              <p className="mt-1 text-sm text-white/55">{path.note}</p>

              <ol className="mt-5 space-y-5">
                {path.ids.map((id, step) => {
                  const course = available(id);
                  if (!course) return null;
                  const weeks = Math.max(1, Math.ceil(course.videoMinutes / 60 / perWeek));
                  const guides = allArticles.filter((a) => a.topicSlug === topicFor[id]).slice(0, 3);
                  return (
                    <li key={id} className="border border-white/[0.07] bg-bgSecondary p-6">
                      <p className="text-xs uppercase tracking-widest text-primary/70">
                        Step {step + 1}
                        {experience === "some" && step === 0 && path.ids.length > 1
                          ? " · optional if you already know the basics"
                          : ""}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold">
                        <Link to={`/course/${course.id}`} className="hover:text-primary">
                          {course.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-white/55">
                        {course.lessonCount} lessons · {minutesLabel(course.videoMinutes)} of video · taught by{" "}
                        {course.instructor.name}
                      </p>
                      <p className="mt-2 text-sm text-primary">
                        About {weeks} {weeks === 1 ? "week" : "weeks"} to watch at {perWeek} hour
                        {perWeek === 1 ? "" : "s"} a week, before practice time.
                      </p>

                      <ol className="mt-4 space-y-3">
                        {course.curriculum.map((m) => (
                          <li key={m.module} className="border-l-2 border-primary/50 pl-4">
                            <h4 className="text-sm font-semibold">
                              Module {m.module}: {m.title}
                            </h4>
                            <ul className="mt-1 list-disc pl-5 text-sm text-white/60 marker:text-primary/60">
                              {m.topics.map((t) => (
                                <li key={t}>{t}</li>
                              ))}
                            </ul>
                          </li>
                        ))}
                      </ol>

                      {guides.length > 0 && (
                        <div className="mt-5">
                          <p className="text-sm font-semibold">Free guides on this topic</p>
                          <ul className="mt-1 list-disc pl-5 text-sm marker:text-primary/60">
                            {guides.map((a) => (
                              <li key={a.slug}>
                                <Link to={`/articles/${a.slug}`} className="text-primary hover:underline">
                                  {a.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}

          <section aria-labelledby="how-roadmap-works">
            <h2 id="how-roadmap-works" className="text-xl font-semibold mb-3">How this roadmap works</h2>
            <p className="text-white/65 leading-relaxed">
              Answer the three questions at the top and the page shows the courses that match, in a
              suggested order. Each course lists its modules, so you can see what you would learn
              before you decide anything. The study-time estimate divides the total length of the
              lesson videos by the hours you can study each week and rounds up to whole weeks. It
              counts watching only. Practising what you watch, which is where most learning happens,
              takes extra time, so treat the estimate as the shortest possible plan.
            </p>
            <p className="mt-3 text-white/65 leading-relaxed">
              The suggested order is a starting point. If you already know the basics of a subject,
              choose the second step. If you are unsure, pick the first and move on when it feels easy.
              Free guides under each course are a good way to try a topic before you start.
            </p>
          </section>

          <p className="text-sm text-white/55">
            More courses are on the way. See what is coming on the{" "}
            <Link to="/#courses" className="text-primary hover:underline">
              courses section
            </Link>{" "}
            of the homepage.
          </p>
        </div>
      </main>
    </div>
  );
}
