import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardBody } from '@nextui-org/react';
import { PrimaryButton } from '../components/ReusableComponents';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQGroup {
  heading: string;
  items: FAQItem[];
}

// The full FAQ. The landing page's FAQSection (components/Home/FAQSection.tsx)
// shows a short subset of these.
const faqGroups: FAQGroup[] = [
  {
    heading: 'About SRK University',
    items: [
      {
        question: 'What is The SRK University?',
        answer:
          'The SRK University is an online learning platform based in Nepal, operated by SRK Industries Pvt. Ltd. (OCR registration no. 357208). We teach practical, job-related skills through recorded video courses, live webinars and free written guides. Our courses cover video editing, graphic design, motion graphics, digital marketing and communication skills, and are built for beginners as well as people who want to strengthen skills they already use at work.',
      },
      {
        question: 'Who teaches the courses?',
        answer:
          'Courses are taught by instructors who use these tools in their own professional work, such as video editors, designers and marketers. You can read about our leadership and instructors on the About Us page.',
      },
      {
        question: 'Do I need any previous experience?',
        answer:
          'No. Most of our courses are marked Beginner and start from the basics, such as installing the software and finding your way around the interface. A few courses, such as Premiere Pro Mastery and After Effects for Motion Graphics, are Intermediate or Advanced; each course page lists its level so you can choose the right starting point.',
      },
      {
        question: 'Is everything on the site paid?',
        answer:
          'No. Our Articles and Blog sections are free for everyone and do not require an account. They include step-by-step guides on Photoshop, Premiere Pro, DaVinci Resolve, SEO, content marketing, AI tools, communication, resumes and career planning. The video courses are part of our paid plans.',
      },
    ],
  },
  {
    heading: 'Courses and learning',
    items: [
      {
        question: 'Which courses do you offer?',
        answer:
          'Our current courses are Premiere Pro Mastery, Photoshop Essentials, Digital Marketing Mastery, Graphic Design Foundations, After Effects and Communication Skills. After Effects for Motion Graphics, DaVinci Resolve Basics and Adobe InDesign are coming soon. We add and update courses over time, and the course list on the homepage always shows what is currently available.',
      },
      {
        question: 'How long does a course take?',
        answer:
          'Each course page lists the number of recorded lessons and their total video time, which ranges from under an hour to a little over two hours. Because lessons are recorded, you can go faster or slower depending on your schedule, and practice time is extra.',
      },
      {
        question: 'How are the courses delivered?',
        answer:
          'Courses are made of short recorded video lessons grouped into modules, so you can watch them at any time and repeat any lesson. Some programs also include live webinars where you can ask instructors questions. You only need a computer with the relevant software and a stable internet connection; a phone works for watching lessons, but practical work in tools like Photoshop or Premiere Pro needs a computer.',
      },
      {
        question: 'Do I get a certificate?',
        answer:
          'Yes. When you complete a course, you receive a course completion certificate within 7 days. If you have not received it after 7 days, contact our support team with your registered email address and the course name. It is a completion certificate, not an academic degree or accredited qualification.',
      },
      {
        question: 'Where do I find my courses after enrolling?',
        answer:
          'Log in and open your dashboard, then select Courses in the menu. Every course included in your plan is listed there, and each one opens in the course player where you can continue from where you stopped.',
      },
      {
        question: 'Do I need to buy every course separately?',
        answer:
          'No. Access is based on the plan you choose. Each plan includes a set of courses, so you get all of the courses in your plan with a single enrollment. The Packages page shows which courses each plan includes.',
      },
    ],
  },
  {
    heading: 'Enrollment and payment',
    items: [
      {
        question: 'How do I enroll?',
        answer:
          'Choose a plan on the Packages page and create an account with your name, email address and phone number. You then pay for the plan and submit your payment details. Once our team has verified the payment, your courses are unlocked in your dashboard.',
      },
      {
        question: 'Is it a one-time payment, and how long do I keep access?',
        answer:
          'Each plan is a one-time payment, with prices in NPR including tax. There is no monthly fee. Once our team has verified your payment, you get lifetime access to the courses included in your plan.',
      },
      {
        question: 'Which payment methods do you accept?',
        answer:
          'You can pay by bank transfer or with the eSewa or Khalti digital wallets by scanning the QR code shown during sign-up. After paying, you upload your payment receipt so our team can match it to your account.',
      },
      {
        question: 'How long does payment verification take?',
        answer:
          'Our team checks payments manually during support hours, and most are verified within 1 day. If your account is still not active after that, contact us with your registered email address and a copy of your receipt.',
      },
      {
        question: 'Can I get a refund?',
        answer:
          'Purchases are generally final once course access has been granted, so please read the course and plan details before you pay. If you believe you were charged in error or had a problem with your purchase, contact us and we will review your request individually. Full details are in our Privacy and Refund Policy.',
      },
      {
        question: 'Can I change or upgrade my plan?',
        answer:
          'Yes. Contact our support team with your registered email address and the plan you would like to move to, and we will explain the options and any price difference.',
      },
    ],
  },
  {
    heading: 'Account and support',
    items: [
      {
        question: 'I forgot my password. What should I do?',
        answer:
          'Select "Forgot Password" on the login page and enter your registered email address. We will email you a link to set a new password. If the email does not arrive within a few minutes, check your spam folder.',
      },
      {
        question: 'A video will not play or the site is not loading. What can I try?',
        answer:
          'Refresh the page, check your internet connection, and try a different browser such as Chrome or Firefox. Clearing your browser cache also fixes most loading problems. If it still does not work, contact us and tell us which course and lesson you were on and what device you are using.',
      },
      {
        question: 'How do I contact support?',
        answer:
          'Email srkcaregroup@gmail.com, call +977 976-9223013, or use the form on our Contact page. Our support team is available every day from 7 AM to 11 PM (Nepal time).',
      },
      {
        question: 'How do you use my personal information?',
        answer:
          'We use your information to run your account, deliver courses, verify payments and provide support. We do not sell your personal information. Our Privacy and Refund Policy explains what we collect and how we protect it.',
      },
    ],
  },
  {
    heading: 'Affiliate program',
    items: [
      {
        question: 'What is the affiliate program?',
        answer:
          'The affiliate program is optional and separate from learning. Enrolled learners who choose to join can recommend SRK University to others and receive a commission on referred enrollments, under the rules in our Affiliate Terms. You do not need to join it to take any course.',
      },
      {
        question: 'Why is identity verification (KYC) required for affiliates?',
        answer:
          'Before we pay out affiliate commissions, we verify each affiliate\'s identity and bank details. This protects affiliates and prevents fraud. Learners who only take courses do not need to complete KYC.',
      },
      {
        question: 'Is income guaranteed?',
        answer:
          'No. Any earnings from the affiliate program depend entirely on your own effort and circumstances, and many affiliates earn little or nothing. Please join SRK University to learn skills, not as a way to make money.',
      },
    ],
  },
];

export const FAQ = () => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggleAccordion = (index: number) => {
    setOpenIndexes((prevIndexes) =>
      prevIndexes.includes(index)
        ? prevIndexes.filter((i) => i !== index)
        : [...prevIndexes, index]
    );
  };

  return (
    <div className="min-h-screen bg-bgPrimary text-textPrimary p-4 sm:p-8">
      <div className="max-w-4xl mx-auto sm:py-10">
        <h1 className="text-4xl pt-8 pb-4 font-bold text-center text-textPrimary">
          Frequently Asked Questions
        </h1>
        <p className="text-center text-textPrimary/70 mb-12 text-lg">
          Find answers to common questions about SRK University
        </p>

        <div className="flex flex-col gap-12">
          {faqGroups.map((group, groupIndex) => (
            <section key={group.heading}>
              <h2 className="text-2xl font-bold mb-4 text-primary">{group.heading}</h2>
              <div className="flex flex-col gap-4">
                {group.items.map((faq, itemIndex) => {
                  const index = groupIndex * 100 + itemIndex;
                  return (
            <div key={index} className="border-b-4 border-[#333]">
              <button
                onClick={() => toggleAccordion(index)}
                className={`flex w-full items-center justify-between p-4 text-left transition-colors ${
                  openIndexes.includes(index)
                    ? 'bg-custom-gradient text-black'
                    : 'text-textPrimary'
                }`}
              >
                <span className="text-lg font-semibold">{faq.question}</span>
                <span>
                  {openIndexes.includes(index) ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                  )}
                </span>
              </button>
              <div
                className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndexes.includes(index)
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="p-4 text-textPrimary/80 text-left">{faq.answer}</div>
                </div>
              </div>
            </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <Card className="bg-bgSecondary text-textPrimary mt-16 p-4">
          <CardBody className="text-center">
            <h2 className="text-2xl font-bold mb-4 text-primary">Still have questions?</h2>
            <p className="text-textPrimary/70 mb-6">
              Can't find the answer you're looking for? Please contact our support team.
            </p>
            <Link to="/contact" className="mx-auto">
              <PrimaryButton label="Contact Support" />
            </Link>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default FAQ;
