import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Courses } from "../../Data/CourseData";

// The outlines come straight from CourseData, so editing a course there updates
// this section and its course page together.
const featured = ["Premiere Pro Mastery", "Digital Marketing Mastery"]
  .map((title) => Courses.find((course) => course.title === title))
  .filter((course) => course !== undefined);

export function CourseOutlines() {
  return (
    <section aria-labelledby="course-outlines" className="py-12 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-primary">COURSE OUTLINES</h3>
        <h2 id="course-outlines" className="text-4xl font-bold mb-10 text-center">
          INSIDE TWO OF OUR COURSES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          {featured.map((course) => (
            <article key={course.id} className="flex flex-col bg-bgSecondary border border-white/[0.07] p-6">
              <h3 className="text-xl font-semibold text-white">{course.title}</h3>
              <p className="text-sm text-white/50 mt-1">
                {course.level} · Taught by {course.instructor.name}
              </p>
              <p className="text-sm text-white/65 leading-relaxed mt-3">{course.description}</p>

              <ol className="mt-5 space-y-4 flex-1">
                {course.curriculum.map((module) => (
                  <li key={module.module} className="border-l-2 border-primary/50 pl-4">
                    <h4 className="text-sm font-semibold text-white">
                      Module {module.module}: {module.title}
                    </h4>
                    <ul className="list-disc pl-5 mt-1 text-sm text-white/60 leading-relaxed marker:text-primary/60">
                      {module.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              <Link to={`/course/${course.id}`} className="inline-flex items-center gap-2 mt-6 text-sm text-primary hover:underline">
                View the {course.title} course page <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
