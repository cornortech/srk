export type { Article, ArticleBlock } from "./types";
export { topicMeta } from "./types";
export { premiereProArticles } from "./premiereProArticles";
export { photoshopArticles } from "./photoshopArticles";
export { digitalMarketingArticles } from "./digitalMarketingArticles";
export { afterEffectsArticles } from "./afterEffectsArticles";
export { graphicDesignArticles } from "./graphicDesignArticles";
export { davinciArticles } from "./davinciArticles";
export { aiArticles } from "./aiArticles";
export { indesignArticles } from "./indesignArticles";
export { communicationArticles } from "./communicationArticles";
export { studentSuccessArticles } from "./studentSuccessArticles";

import { premiereProArticles } from "./premiereProArticles";
import { photoshopArticles } from "./photoshopArticles";
import { digitalMarketingArticles } from "./digitalMarketingArticles";
import { afterEffectsArticles } from "./afterEffectsArticles";
import { graphicDesignArticles } from "./graphicDesignArticles";
import { davinciArticles } from "./davinciArticles";
import { aiArticles } from "./aiArticles";
import { indesignArticles } from "./indesignArticles";
import { communicationArticles } from "./communicationArticles";
import { studentSuccessArticles } from "./studentSuccessArticles";

const unsorted = [
  ...premiereProArticles,
  ...photoshopArticles,
  ...digitalMarketingArticles,
  ...afterEffectsArticles,
  ...graphicDesignArticles,
  ...davinciArticles,
  ...aiArticles,
  ...indesignArticles,
  ...communicationArticles,
  ...studentSuccessArticles,
];

// Newest first, so a new article appears at the top of /articles and the
// homepage. Articles published on the same day are ordered by last update.
export const allArticles = unsorted.sort(
  (a, b) =>
    b.published.localeCompare(a.published) ||
    (b.updated ?? b.published).localeCompare(a.updated ?? a.published),
);

export const topics = [
  { slug: "premiere-pro", label: "Premiere Pro" },
  { slug: "photoshop", label: "Photoshop" },
  { slug: "digital-marketing", label: "Digital Marketing" },
  { slug: "after-effects", label: "After Effects" },
  { slug: "graphic-design", label: "Graphic Design" },
  { slug: "davinci-resolve", label: "DaVinci Resolve" },
  { slug: "ai-automation", label: "AI & Automation" },
  { slug: "indesign", label: "Adobe InDesign" },
  { slug: "communication", label: "Communication Skills" },
  { slug: "student-success", label: "Student Success" },
];

// Broader groups shown above the topic filter on /articles. Every group has
// articles in it; add a topic slug here when a new topic is created.
export const categories = [
  {
    slug: "digital-skills",
    label: "Digital Skills",
    topicSlugs: ["premiere-pro", "photoshop", "after-effects", "graphic-design", "davinci-resolve", "indesign", "ai-automation"],
  },
  {
    slug: "marketing",
    label: "Business & Marketing",
    topicSlugs: ["digital-marketing"],
  },
  {
    slug: "career-study",
    label: "Career & Study Skills",
    topicSlugs: ["communication", "student-success"],
  },
];
