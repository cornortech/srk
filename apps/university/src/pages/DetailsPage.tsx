import { Avatar, Accordion, AccordionItem } from "@nextui-org/react";
import { CertificateNote } from "../components/CertificateNote";
import { Clock, Award, CheckCircle } from "lucide-react";
import { Courses } from "../Data/CourseData";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { authors } from "../data/articles/authors";
import { AnimationButton } from "../components/AnimationButton";

export function CourseDetails() {
  const { courseId } = useParams();
  const course = Courses.find((c) => c.id === courseId);
  const navigate = useNavigate();
  const instructorProfile = Object.values(authors).find(
    (a) => a.name === course?.instructor.name.replace(/^Mr\.\s*/, "")
  );
  
  const proPackageId = import.meta.env.VITE_PRO_PACKAGE_ID;
  if (course?.comingSoon) {
    return <Navigate to="/#upcoming-courses" replace />;
  }
  if (!course) {
    return <h1>Course not found</h1>;
  }
  return (
    <div className="min-h-screen bg-bgPrimary text-white p-4 sm:p-8 overflow-x-hidden">
      <div className="max-w-custom mx-auto sm:px-6 flex items-center flex-col gap-8">
        <div className="flex md:flex-row-reverse flex-col py-8  gap-10">
          <div className="min-w-0">
            {/* Served from this site: the CDN copy of these files returns 404. */}
            {course.img && (
              <img
                src={course.img}
                alt={`${course.title} course banner`}
                width={600}
                height={337}
                className="w-full max-w-[800px] h-auto rounded-xl"
              />
            )}
          </div>
          <div className=" text-textPrimary mb-8 flex flex-col justify-center ">
            <div className="w-[80%]">
              <h1 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                {course?.title}
              </h1>
              <p className="text-lg mb-6">{course?.description}</p>
              {course.comingSoon && (
                <p className="mb-6 rounded-lg border border-primary/60 px-4 py-3 text-primary">
                  Coming soon. Lessons for this course are not available yet;
                  the outline below shows what is planned.
                </p>
              )}
              <div className="flex flex-wrap justify-between items-center">
                <div className="flex items-center mb-4 sm:mb-0">
                  <Clock className="w-5 h-5 mr-2 text-primary" />
                  <span>{course?.duration}</span>
                </div>
                <div className="flex items-center">
                  <Award className="w-5 h-5 mr-2 text-primary" />
                  <span>{course?.level} level</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-bgSecondary text-textPrimary flex flex-col gap-4 rounded-xl py-6 px-4  mb-10 w-full  ">
          <div className="text-2xl font-bold text-center">
            <h2 className="text-2xl font-bold text-primary">
              {course.comingSoon ? "Planned Curriculum" : "Course Curriculum"}
            </h2>
          </div>
          <div>
            <Accordion variant="splitted">
              {(course.curriculum || []).map((item, index) => (
                <AccordionItem
                  key={index}
                  aria-label={`Module ${item.module}: ${item.title}`}
                  title={`Module ${item.module}: ${item.title}`}
                  className="text-textPrimary bg-bgPrimary my-1"
                  classNames={{
                    title: "text-textPrimary",
                  }}
                >
                  <ul className="list-disc pl-5">
                    {item.topics.map((topic, topicIndex) => (
                      <li key={topicIndex}>{topic}</li>
                    ))}
                  </ul>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        <div className="bg-bgSecondary text-textPrimary px-4 py-6 space-y-6 rounded-xl  mb-8 w-full">
          <div>
            <h2 className="text-2xl font-bold text-primary text-center">
              Your Instructor
            </h2>
          </div>
          <div>
            <div className="flex items-center mb-4">
              <Avatar
                src={course.instructor.avatar}
                name={course.instructor.name}
                className="mr-4 h-20 w-20 shrink-0 border-2 border-primary/40"
                imgProps={{ className: "object-cover" }}
                alt={course.instructor.name}
              />
              <div>
                <h3 className="text-xl font-semibold">
                  {course?.instructor.name}
                </h3>
                <p className="text-gray-400">Course Instructor</p>
              </div>
            </div>
            <p>{course?.instructor.bio}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm">
              {instructorProfile?.linkedin && (
                <a
                  href={instructorProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  LinkedIn profile
                </a>
              )}
              <Link to="/about#team" className="text-primary hover:underline">
                Meet all instructors
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-bgSecondary text-textPrimary py-6 rounded-xl px-4 mb-8 w-full">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-primary text-center">
              What You'll Learn
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {course.whatYoullLearn.map((item, index) => (
                <li key={index} className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <CertificateNote />

        {!course.comingSoon && (
          <div className="text-center">
            <AnimationButton
            onClick={() => {
                navigate(`/auth/sign-up?packageId=${proPackageId}`);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
