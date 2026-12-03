import { useEffect } from "react";
import { useLocation } from "react-router-dom";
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
  "/blog": {
    title: "Blog | SRK University",
    description:
      "Insights on online learning, digital skills, careers and entrepreneurship from The SRK University.",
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
};

const DEFAULT_META = {
  title: "The SRK University",
  description:
    "The SRK University offers practical online courses and skills training with guidance from experienced instructors.",
};

export function canonicalPath(pathname: string): string {
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PATH_ALIASES[trimmed] ?? trimmed;
}

// Runs in the public layout on every navigation. Always points the
// canonical at the current page (never at "/"), and sets title/description
// for the pages listed above. Pages that call useSEO (articles, blog posts)
// are not in PAGE_META, so their own title/description are left alone; the
// canonical written here is the same URL they set.
export function useRouteSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = canonicalPath(pathname);
    const meta = PAGE_META[path];
    if (meta) {
      applySEO({ ...meta, path });
    } else if (/^\/articles(\/|$)|^\/blog\/./.test(path)) {
      // The page's own useSEO already set title/description.
      applySEO({ path });
    } else {
      // Don't leave the previous page's title behind.
      applySEO({ ...DEFAULT_META, path });
    }
  }, [pathname]);
}

export { SITE_URL };
