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
            Industries Pvt. Ltd. We help learners build practical knowledge through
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

        <section className="mb-8 space-y-4 leading-7 text-gray-300">
          <h2 className="text-2xl font-bold text-primary">Our Story</h2>
          <p>
            The SRK University started from a simple observation: many young
            people in Nepal want to work in design, video, marketing and other
            digital fields, but most of the learning material available to them
            is either too theoretical or scattered across random videos with no
            clear order. They know a skill is valuable, but not where to start
            or what to learn next.
          </p>
          <p>
            After months of curriculum development and testing, we launched the
            platform officially in February 2025 from Modi-2, Parbat. Our
            approach is to teach one practical skill at a time, in a clear order,
            using the same tools professionals use at work: Adobe Premiere Pro,
            Photoshop, After Effects and InDesign, DaVinci Resolve, and the
            everyday tools of digital marketing.
          </p>
          <p>
            Every course is planned by instructors who use these tools in their
            own work. Lessons are recorded so learners can study around school,
            jobs and family, and repeat anything that was difficult the first
            time. Alongside the paid courses, we publish free, in-depth articles
            so that anyone can start learning before they spend any money.
          </p>
          <p>
            The SRK University is led by its CEO, Sandip Khadka, an
            entrepreneur who wants to help people gain the skills they need to
            stand strong in today&apos;s competitive world. Since launch, more than
            500 learners have studied with us across 9 courses.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-5 text-2xl font-bold text-primary">What We Teach</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { title: 'Premiere Pro Mastery', meta: 'Intermediate · about 10 weeks', text: 'Video editing from project setup to advanced techniques, cutting, transitions and export.' },
              { title: 'Photoshop Essentials', meta: 'Beginner · about 8 weeks', text: 'Photo editing and retouching, layers, text and designing graphics for print and social media.' },
              { title: 'Digital Marketing Mastery', meta: 'Intermediate · about 12 weeks', text: 'Search engine optimization, social media marketing, content and measuring campaign results.' },
              { title: 'After Effects for Motion Graphics', meta: 'Advanced · about 12 weeks', text: 'Keyframe animation, motion design principles and advanced motion graphics workflows.' },
              { title: 'Graphic Design Foundations', meta: 'Beginner · about 14 weeks', text: 'Design principles, typography and layout, colour and building a consistent brand.' },
              { title: 'DaVinci Resolve Basics', meta: 'Beginner · about 10 weeks', text: 'Editing, colour correction and audio basics in a free professional editing tool.' },
              { title: 'Adobe InDesign', meta: 'Beginner · about 8 weeks', text: 'Multi-page layouts such as brochures, magazines and reports, master pages and print preparation.' },
              { title: 'Communication Skills', meta: 'Beginner · about 6 weeks', text: 'Verbal, non-verbal and written communication, active listening and public speaking.' },
            ].map((course) => (
              <Card key={course.title} className="bg-bgSecondary text-textPrimary">
                <CardBody className="p-5">
                  <h3 className="font-semibold">{course.title}</h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-primary">{course.meta}</p>
                  <p className="mt-2 text-sm leading-6 text-gray-400">{course.text}</p>
                </CardBody>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-gray-400">
            Want to try our teaching style first? Read our free{' '}
            <Link to="/articles" className="text-primary hover:underline">articles and guides</Link>{' '}
            on design, video editing, digital marketing, AI tools, communication
            and career skills. No account is needed.
          </p>
        </section>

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

        <section id="team" className="mb-10 scroll-mt-32">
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
                name: 'Mr. Sandip Khadka',
                role: 'Chief Executive Officer',
                image: '/gallery/srkLeader.png',
                instagram: 'https://www.instagram.com/realsandipsinghkhadka/',
                description:
                  'An entrepreneur who leads SRK University, helping people gain the practical skills they need to compete in today\'s world.',
              },
              {
                name: 'Mr. Krishna Ale Magar',
                role: 'Video & Digital Marketing',
                image: '/gallery/krishnaAle.webp',
                linkedin: 'https://www.linkedin.com/in/krishna-ale-magar',
                description:
                  'Teaches video production and digital marketing, including Premiere Pro, DaVinci Resolve, SEO and social media.',
              },
              {
                name: 'Mr. Kushal Poudel',
                role: 'Graphic Design Instructor',
                image: '/gallery/kushalPoudel2.jpg',
                linkedin: 'https://www.linkedin.com/in/kushalpoudelll',
                description:
                  'Teaches graphic design, typography, colour and branding, with practical work in Photoshop and InDesign.',
              },
              {
                name: 'Mr. Sushil Poudel',
                role: 'Motion Graphics Instructor',
                image: '/gallery/sushilPoudel.jpg',
                linkedin: 'https://www.linkedin.com/in/sushil-poudel-6a5765353',
                description:
                  'Teaches motion graphics and animation, with a focus on After Effects, keyframes and complete motion design projects.',
              },
            ].map((person) => (
              <Card
                key={person.name}
                className="overflow-hidden border border-white/5 bg-bgSecondary text-textPrimary"
              >
                <div className="h-56 overflow-hidden bg-black/20">
                  {person.image ? (
                    <img
                      src={person.image}
                      alt={person.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-5xl font-bold text-primary/70">
                      {person.name.replace('Mr. ', '').split(' ').map((w) => w[0]).join('')}
                    </div>
                  )}
                </div>
                <CardBody className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {person.role}
                  </p>
                  <h3 className="mt-2 text-lg font-bold">{person.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {person.description}
                  </p>
                  {person.instagram && (
                    <a
                      href={person.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-sm text-primary hover:underline"
                    >
                      Instagram profile
                    </a>
                  )}
                  {person.linkedin && (
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-sm text-primary hover:underline"
                    >
                      LinkedIn profile
                    </a>
                  )}
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        <Card className="mb-8 bg-bgSecondary text-textPrimary">
          <CardBody className="p-6 sm:p-8">
            <h2 className="mb-4 text-2xl font-bold text-primary">
              Company Information
            </h2>
            <dl className="grid grid-cols-1 gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
              {[
                ['Legal name', 'SRK Industries Pvt. Ltd.'],
                ['Registration', 'Office of the Company Registrar (OCR), Nepal, Reg. No. 357208'],
                ['PAN', '621265334'],
                ['Address', 'Modi-2, Parbat, Nepal'],
                ['Website', 'thesrkuniversity.com'],
                ['Email', 'srkcaregroup@gmail.com'],
                ['Phone', '+977 976-9223013'],
                ['Support hours', 'Every day, 7:00 AM to 11:00 PM (Nepal time)'],
                ['CEO', 'Sandip Khadka'],
                ['Launched', 'February 2025'],
                ['Learners taught', '500+ across 9 courses'],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-gray-500">{label}</dt>
                  <dd className="text-gray-200">{value}</dd>
                </div>
              ))}
            </dl>
          </CardBody>
        </Card>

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
