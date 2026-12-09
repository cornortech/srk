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
  const perWeek = Number.isFinite(hours) && hours > 0 ? hours : 1;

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

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <label htmlFor="hours" className="text-sm text-white/75">
              Hours I can study each week:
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
        </div>
      </header>

      <main className="px-6 py-10">
        <div className="max-w-4xl mx-auto text-left space-y-12">
          {paths.map((path) => (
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
                      <p className="text-xs uppercase tracking-widest text-primary/70">Step {step + 1}</p>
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
