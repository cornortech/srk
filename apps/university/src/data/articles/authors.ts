// Who wrote each article, and when. Shown as a byline + author box on every
// article page and in its Article structured data, so Google (and AdSense
// reviewers) can see real, named people behind the content.
//
// To change an author or add a LinkedIn link, edit this file only.

export interface Author {
  id: string;
  name: string;
  role: string;
  photo: string; // leave "" to show initials
  bio: string;
  /** Full profile URL, e.g. https://www.linkedin.com/in/username. Leave empty to hide. */
  linkedin?: string;
}

export const authors: Record<string, Author> = {
  "krishna-ale-magar": {
    id: "krishna-ale-magar",
    name: "Krishna Ale Magar",
    role: "Video & Digital Marketing Instructor",
    photo: "/gallery/krishnaAle.webp",
    bio: "Krishna teaches video production and digital marketing at The SRK University, covering editing in Premiere Pro and DaVinci Resolve, SEO, social media and measuring campaign results.",
    linkedin: "https://www.linkedin.com/in/krishna-ale-magar",
  },
  "kushal-poudel": {
    id: "kushal-poudel",
    name: "Kushal Poudel",
    role: "Graphic Design Instructor",
    photo: "/gallery/kushalPoudel2.jpg",
    bio: "Kushal teaches graphic design at The SRK University, including layout, typography, colour and branding, and practical work in Photoshop and Adobe InDesign. He also writes our guides on AI tools, communication and career skills for students.",
    linkedin: "https://www.linkedin.com/in/kushalpoudelll",
  },
  "sushil-poudel": {
    id: "sushil-poudel",
    name: "Sushil Poudel",
    role: "Motion Graphics Instructor",
    photo: "/gallery/sushilPoudel.jpg",
    bio: "Sushil teaches motion graphics and animation at The SRK University, with a focus on After Effects, keyframe animation and motion design workflows.",
    linkedin: "https://www.linkedin.com/in/sushil-poudel-6a5765353",
  },
  "srk-editorial": {
    id: "srk-editorial",
    name: "SRK University Editorial Team",
    role: "Instructors and learning team",
    photo: "/logo.png",
    bio: "Guides written and reviewed by the instructors and learning team at The SRK University, operated by SRK Industries Pvt. Ltd.",
  },
};

// Which author covers each topic.
export const topicAuthor: Record<string, string> = {
  "premiere-pro": "krishna-ale-magar",
  "davinci-resolve": "krishna-ale-magar",
  "digital-marketing": "krishna-ale-magar",
  "photoshop": "kushal-poudel",
  "graphic-design": "kushal-poudel",
  "indesign": "kushal-poudel",
  "after-effects": "sushil-poudel",
  "ai-automation": "kushal-poudel",
  "communication": "kushal-poudel",
  "student-success": "kushal-poudel",
};

// First published / last updated, taken from when each topic's articles
// were added and last edited. Update `updated` when you revise a topic.
export const topicDates: Record<string, { published: string; updated: string }> = {
  "premiere-pro": { published: "2026-05-31", updated: "2026-08-02" },
  "davinci-resolve": { published: "2026-05-31", updated: "2026-08-02" },
  "digital-marketing": { published: "2026-05-31", updated: "2026-11-27" },
  "photoshop": { published: "2026-05-31", updated: "2026-11-27" },
  "graphic-design": { published: "2026-05-31", updated: "2026-11-27" },
  "indesign": { published: "2026-05-31", updated: "2026-08-02" },
  "after-effects": { published: "2026-05-31", updated: "2026-08-02" },
  "ai-automation": { published: "2026-05-31", updated: "2026-08-02" },
  "communication": { published: "2026-05-31", updated: "2026-08-02" },
  "student-success": { published: "2026-07-22", updated: "2026-11-27" },
};

export function getArticleAuthor(topicSlug: string): Author {
  return authors[topicAuthor[topicSlug] ?? "srk-editorial"] ?? authors["srk-editorial"];
}

export function getArticleDates(topicSlug: string) {
  return topicDates[topicSlug] ?? { published: "2026-05-31", updated: "2026-11-27" };
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
