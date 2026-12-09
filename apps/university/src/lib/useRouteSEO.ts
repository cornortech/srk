import { useEffect } from "react";
import { useLocation, useMatches } from "react-router-dom";
import { Courses } from "../Data/CourseData";
import { SITE_URL, applySEO } from "./useSEO";

// Old camelCase URL still linked from some places; Google should only ever
// see the hyphenated one.
const PATH_ALIASES: Record<string, string> = {
  "/termsAndCondition": "/terms-and-conditions",
};

// Titles/descriptions for the public pages that don't call useSEO
// themselves. Without these every one of them shipped the homepage's
// title, description and (worst of all) canonical URL, which tells Google
// they are duplicates of "/".
const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "The SRK University | Practical Online Courses and Skills",
    description:
      "The SRK University offers practical online courses in digital marketing, design, video editing, communication and career skills, with guidance from experienced instructors.",
  },
  "/about": {
    title: "About Us | SRK University",
    description:
      "Learn who we are at The SRK University: our mission, our instructors and team, and how we help students build practical, job-ready skills.",
  },
  "/contact": {
    title: "Contact Us | SRK University",
    description:
      "Get in touch with The SRK University by phone, email or our contact form for questions about courses, enrollment and support.",
  },
  "/faq": {
    title: "Frequently Asked Questions | SRK University",
    description:
      "Answers to common questions about SRK University courses, enrollment, payments, access and support.",
  },
  "/help": {
    title: "Help Center | SRK University",
    description:
      "Guides and support for using The SRK University: accounts, courses, payments and troubleshooting.",
  },
  "/features": {
    title: "Features | SRK University",
    description:
      "What you get with The SRK University: structured courses, expert instructors, live mentorship and a supportive learning community.",
  },
  "/how-it-works": {
    title: "How It Works | SRK University",
    description:
      "How learning at The SRK University works, from choosing a course and enrolling to studying and applying your new skills.",
  },
  "/getting-started": {
    title: "Getting Started | SRK University",
    description:
      "A step-by-step guide to creating your account and starting your first course at The SRK University.",
  },
  "/privacy-policy": {
    title: "Privacy and Refund Policy | SRK University",
    description:
      "How The SRK University collects, uses and protects your personal information, and our refund policy.",
  },
  "/terms-and-conditions": {
    title: "Terms and Conditions | SRK University",
    description:
      "The terms and conditions that apply when you use The SRK University website and courses.",
  },
  "/disclaimer": {
    title: "Disclaimer | SRK University",
    description: "Disclaimer for content and services provided by The SRK University.",
  },
  "/affiliate-terms": {
    title: "Affiliate Terms | SRK University",
    description: "Terms that apply to The SRK University affiliate program.",
  },
  "/learn/who-is-it-for": {
    title: "Who Our Courses Are For | SRK University",
    description: "See which kinds of learners our design, video and marketing courses are planned for.",
  },
  "/learn/why-srk-university": {
    title: "Why Learn With Us | SRK University",
    description: "How learning at The SRK University is organised and what makes our approach different.",
  },
  "/learn/course-tracks": {
    title: "Course Tracks | SRK University",
    description: "An overview of the skills covered in each course track.",
  },
  "/learn/seize-your-moment": {
    title: "Why Start Learning Now | SRK University",
    description: "Our learning principles and why it helps to start building skills early.",
  },
  "/learn/milestone-journey": {
    title: "Learning Milestones | SRK University",
    description: "What opens up month by month as you continue learning with us.",
  },
  "/learn/why-enroll": {
    title: "Why Enroll | SRK University",
    description: "What happens when you enroll and how your learning journey begins.",
  },
  "/learn/uncover-essentials": {
    title: "Course Essentials | SRK University",
    description: "The essential foundations our courses build before advanced techniques.",
  },
  "/learn/exclusive-community": {
    title: "Learning Community | SRK University",
    description: "How the learner community supports your progress.",
  },
  "/learn/learn-from-experts": {
    title: "Learn From Instructors | SRK University",
    description: "How our instructors teach practical, current workflows.",
  },
  "/learn/structured-learning": {
    title: "Structured Learning | SRK University",
    description: "How the learning pathway is ordered from basics to finished projects.",
  },
  "/learn/live-mentorship": {
    title: "Live Mentorship | SRK University",
    description: "What live mentorship sessions add to recorded lessons.",
  },
  "/learn/achiever-community": {
    title: "Achiever Community | SRK University",
    description: "The people you learn alongside and why that matters.",
  },
  "/learn/upcoming-skills": {
    title: "Upcoming Skills | SRK University",
    description: "Courses we plan to add next.",
  },
  "/learn/choose-your-plan": {
    title: "Choose Your Plan | SRK University",
    description: "Compare our learning plans and pick the one that fits your goals.",
  },
  "/packages": {
    title: "Learning Plans | SRK University",
    description: "Compare SRK University learning plans, the courses in each and their prices.",
  },
  "/affiliate-landing": {
    title: "Affiliate Program | SRK University",
    description: "How the optional SRK University affiliate program works for enrolled learners.",
  },
  "/payment-gateway": {
    title: "Payment QR | SRK University",
    description: "Today's payment QR code for SRK University course purchases.",
  },
  "/auth/login": {
    title: "Log In | SRK University",
    description: "Log in to your SRK University account.",
  },
  "/auth/sign-up": {
    title: "Sign Up | SRK University",
    description: "Create your SRK University account.",
  },
  "/auth/forgot-password": {
    title: "Forgot Password | SRK University",
    description: "Request a password reset for your SRK University account.",
  },
  "/auth/reset-password": {
    title: "Reset Password | SRK University",
    description: "Set a new password for your SRK University account.",
  },
};

// Account, payment and sales-funnel pages: usable by visitors, kept out of
// search results. "/affiliate-terms" and "/packages" deliberately don't match.
const NOINDEX =
  /^\/(auth|study|affiliate|admin|srkgrowportal|webcam|payment-gateway|package|learn|affiliate-landing)(\/|$)/;

const DEFAULT_META = {
  title: "The SRK University",
  description:
    "The SRK University offers practical online courses and skills training with guidance from experienced instructors.",
};

export function canonicalPath(pathname: string): string {
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PATH_ALIASES[trimmed] ?? trimmed;
}

// Runs once for every route (see RootLayout in App.tsx). Always points the
// canonical at the current page, sets the robots tag, and sets
// title/description. Article and plan pages set their own with useSEO.
export function useRouteSEO() {
  const { pathname } = useLocation();
  const notFoundRoute = useMatches().some(
    (m) => (m.handle as { notFound?: boolean } | undefined)?.notFound
  );

  useEffect(() => {
    const path = canonicalPath(pathname);
    const courseId = /^\/course\/([^/]+)$/.exec(path)?.[1];
    const course = Courses.find((c) => c.id === courseId);
    const notFound = notFoundRoute || (courseId !== undefined && !course);
    const noindex = notFound || NOINDEX.test(path);

    if (notFound) {
      applySEO({
        title: "Page Not Found | SRK University",
        description: "The page you asked for does not exist.",
        path,
        noindex,
      });
    } else if (course) {
      applySEO({
        title: `${course.title} Course | SRK University`,
        description: course.description,
        path,
        noindex,
      });
    } else if (PAGE_META[path]) {
      applySEO({ ...PAGE_META[path], path, noindex });
    } else if (/^\/(articles|packages\/)/.test(path)) {
      // The page's own useSEO sets title/description.
      applySEO({ path, noindex });
    } else {
      // Don't leave the previous page's title behind.
      applySEO({ ...DEFAULT_META, path, noindex });
    }
  }, [pathname, notFoundRoute]);
}

export { SITE_URL };
