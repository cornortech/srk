import { Card, CardBody } from '@nextui-org/react';
import { BookOpen, Users, Award, Globe, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bgPrimary text-textPrimary p-4 sm:p-8">
      <article className="max-w-5xl mx-auto sm:px-6 sm:py-10">
        <header className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            About us
          </p>
          <h1 className="text-4xl font-bold pb-4 text-textPrimary">
            About SRK University
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-gray-300">
            SRK University is an online education platform operated by SRK
            Industries. We help learners build practical knowledge through
            structured courses and digital learning resources.
          </p>
        </header>

        <Card className="mb-8 bg-bgSecondary text-textPrimary">
          <CardBody className="p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <section>
                <h2 className="mb-3 text-2xl font-bold text-primary">
                  Our Mission
                </h2>
                <p className="leading-7 text-gray-300">
                  Our mission is to make useful, clearly structured learning
                  accessible to people at different stages of their personal and
                  professional journeys. We focus on explaining concepts step by
                  step and connecting education with real-world skills.
                </p>
              </section>
              <section>
                <h2 className="mb-3 text-2xl font-bold text-primary">
                  What We Offer
                </h2>
                <p className="leading-7 text-gray-300">
                  The platform provides online courses, study materials,
                  packages, progress tools, and customer support. Courses and
                  learning resources may be updated or expanded as new content
                  becomes available.
                </p>
              </section>
            </div>
          </CardBody>
        </Card>

        <section className="mb-8">
          <h2 className="mb-5 text-2xl font-bold text-primary">
            How We Support Learning
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                icon: BookOpen,
                title: 'Structured Courses',
                text: 'Organized learning paths',
              },
              {
                icon: Users,
                title: 'Learner Support',
                text: 'Guidance and assistance',
              },
              {
                icon: Award,
                title: 'Progress Tools',
                text: 'Track the learning journey',
              },
              {
                icon: Globe,
                title: 'Online Access',
                text: 'Learn from supported devices',
              },
            ].map(({ icon: Icon, title, text }) => (
              <Card key={title} className="bg-bgSecondary text-textPrimary">
                <CardBody className="items-center p-5 text-center">
                  <Icon className="mb-3 h-8 w-8 text-primary" />
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-gray-400">{text}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-6 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Our People
            </p>
            <h2 className="text-3xl font-bold">Leadership & Instructors</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-400">
              Meet the people helping shape SRK University, from organizational
              leadership to specialist course instruction.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: 'SRK Leadership',
                role: 'Chief Executive Officer',
                image: '/gallery/srkLeader.png',
                description: 'Guiding the vision and growth of SRK University.',
              },
              {
                name: 'Mr. Krishna Ale Magar',
                role: 'Video & Digital Marketing',
                image: '/gallery/krishnaAle.webp',
                description: 'Video production and digital growth instruction.',
              },
              {
                name: 'Mr. Kushal Poudel',
                role: 'Graphic Design Instructor',
                image: '/gallery/kushalPoudel.jpg',
                description:
                  'Graphic design and professional visual education.',
              },
              {
                name: 'Mr. Santosh Kunwar',
                role: 'Motion Graphics Instructor',
                image: '/gallery/santoshKunwar.avif',
                description: 'Animation and motion graphics instruction.',
              },
            ].map((person) => (
              <Card
                key={person.name}
                className="overflow-hidden border border-white/5 bg-bgSecondary text-textPrimary"
              >
                <div className="h-56 overflow-hidden bg-black/20">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <CardBody className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {person.role}
                  </p>
                  <h3 className="mt-2 text-lg font-bold">{person.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {person.description}
                  </p>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        <Card className="mb-8 bg-bgSecondary text-textPrimary">
          <CardBody className="p-6 sm:p-8">
            <h2 className="mb-3 text-2xl font-bold text-primary">
              Our Approach
            </h2>
            <div className="space-y-4 leading-7 text-gray-300">
              <p>
                We aim to present educational content in a clear, responsible,
                and understandable way. We do not promise guaranteed employment,
                income, or academic results; outcomes vary according to each
                learner&apos;s effort, experience, and circumstances.
              </p>
              <p>
                SRK University is operated through thesrkuniversity.com.
                Questions about course access, account use, policies, or the
                website can be sent through our contact page or directly to our
                support email.
              </p>
            </div>
          </CardBody>
        </Card>

        <section className="rounded-2xl border border-gray-700 p-6 text-center sm:p-8">
          <h2 className="mb-3 text-2xl font-bold text-primary">
            Contact SRK University
          </h2>
          <p className="mb-5 text-gray-300">
            For support, feedback, or general information, we welcome learner
            and website inquiries.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex rounded-lg bg-primary px-5 py-3 font-semibold text-black transition-opacity hover:opacity-90"
            >
              Visit Contact Page
            </Link>
            <a
              href="mailto:srkcaregroup@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg border border-primary px-5 py-3 font-semibold text-primary hover:bg-primary hover:text-black"
            >
              <Mail className="h-5 w-5" />
              srkcaregroup@gmail.com
            </a>
          </div>
          <p className="mt-6 text-sm text-gray-400">
            Operated by SRK Industries Pvt. Ltd. (OCR Reg. No. 357208)
          </p>
        </section>
      </article>
    </div>
  );
}
