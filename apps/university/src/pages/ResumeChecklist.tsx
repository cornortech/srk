import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSEO } from "../lib/useSEO";

const groups: { title: string; items: string[] }[] = [
  {
    title: "Contact details",
    items: [
      "Your full name is at the top, in a larger size than the rest of the text.",
      "A phone number you answer and a professional email address (not a nickname).",
      "Your city and country. A full street address is not needed.",
      "A LinkedIn or portfolio link, only if it is complete and up to date.",
    ],
  },
  {
    title: "Summary",
    items: [
      "Two or three lines on who you are and what kind of role or internship you want.",
      "The summary mentions skills that fit the role you are applying for.",
    ],
  },
  {
    title: "Education",
    items: [
      "Course or degree, institution and dates (or the expected finish date).",
      "Subjects, projects or results are listed only if they support the role.",
    ],
  },
  {
    title: "Experience, internships and projects",
    items: [
      "The most recent item comes first.",
      "Each entry has a role, an organisation and dates.",
      "Each bullet starts with an action word and says what you did and what came of it.",
      "Numbers are used only when you can explain where they come from.",
      "Old or unrelated items are removed so the relevant ones stand out.",
    ],
  },
  {
    title: "Skills",
    items: [
      "The skills match what the job description asks for, and you can show each one.",
      "Skills are grouped (for example software, languages, communication).",
      "No rating bars or percentages. They say little to the reader.",
    ],
  },
  {
    title: "Layout and file",
    items: [
      "One page if possible, two at most.",
      "One font, consistent sizes, spacing and date format throughout.",
      "Enough white space, and text that is easy to read at a normal print size.",
      "Saved as a PDF with a clear name, such as FirstName_LastName_Resume.pdf.",
    ],
  },
  {
    title: "Final checks",
    items: [
      "Spelling and grammar checked. Read the whole resume aloud once.",
      "Someone else has read it and told you what was unclear.",
      "Adjusted for this application instead of sent unchanged to every employer.",
      "Every statement is true, and you could explain it in an interview.",
    ],
  },
];

const total = groups.reduce((n, g) => n + g.items.length, 0);
const STORAGE_KEY = "srk-resume-checklist";

export default function ResumeChecklistPage() {
  useSEO({
    title: "Student Resume Checklist | SRK University",
    description:
      "A free resume checklist for students: contact details, summary, education, experience, skills, layout and final checks. Tick items off as you go, no account needed.",
    path: "/free-resources/resume-checklist",
  });

  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setDone(JSON.parse(saved));
    } catch {
      /* private browsing: the checklist still works, it just is not saved */
    }
  }, []);

  const update = (next: Record<string, boolean>) => {
    setDone(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const count = Object.values(done).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-bgPrimary text-white">
      <header className="px-6 pt-20 pb-10 border-b border-white/[0.06]">
        <div className="max-w-3xl mx-auto text-left">
          <p className="text-xs font-medium uppercase tracking-widest text-primary/70 mb-3">Free resource</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Student Resume Checklist</h1>
          <p className="mt-4 text-white/65 leading-relaxed">
            Use this list before you send a resume for an internship or a first job. Tick each item when
            it is done. Your ticks are saved only in this browser, and nothing is sent to us.
          </p>
          <p className="mt-3 text-sm text-white/55">
            Want more detail? Read{" "}
            <Link to="/articles/how-to-build-a-strong-resume-as-a-student" className="text-primary hover:underline">
              How to Build a Strong Resume as a Student
            </Link>
            .
          </p>
        </div>
      </header>

      <main className="px-6 py-10">
        <div className="max-w-3xl mx-auto text-left">
          <p aria-live="polite" className="mb-8 text-sm text-primary">
            {count} of {total} items done
          </p>

          {groups.map((group, gi) => (
            <section key={group.title} className="mb-8">
              <h2 className="text-xl font-semibold mb-3">{group.title}</h2>
              <ul className="space-y-2">
                {group.items.map((item, ii) => {
                  const id = `r-${gi}-${ii}`;
                  return (
                    <li key={id}>
                      <label htmlFor={id} className="flex items-start gap-3 cursor-pointer text-white/75 leading-relaxed">
                        <input
                          id={id}
                          type="checkbox"
                          checked={!!done[id]}
                          onChange={(e) => update({ ...done, [id]: e.target.checked })}
                          className="mt-1.5 h-4 w-4 shrink-0 accent-[#b68938]"
                        />
                        <span className={done[id] ? "line-through text-white/40" : ""}>{item}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}

          <button
            type="button"
            onClick={() => update({})}
            className="rounded border border-white/20 px-4 py-2 text-sm text-white/70 hover:bg-white/10"
          >
            Clear all ticks
          </button>
        </div>
      </main>
    </div>
  );
}
