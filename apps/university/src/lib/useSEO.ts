import { useEffect } from "react";

export const SITE_URL = "https://thesrkuniversity.com";

interface SEOProps {
  title: string;
  description: string;
  path: string;
}

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// Writes canonical + og:url for `path`, and title/description tags when
// given. Shared by useSEO (per page) and useRouteSEO (layout-wide).
export function applySEO({
  title,
  description,
  path,
  noindex,
}: { path: string; noindex?: boolean } & Partial<Omit<SEOProps, "path">>) {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  if (title) {
    document.title = title;
    setMetaTag("property", "og:title", title);
    setMetaTag("name", "twitter:title", title);
  }
  if (description) {
    setMetaTag("name", "description", description);
    setMetaTag("property", "og:description", description);
    setMetaTag("name", "twitter:description", description);
  }
  setMetaTag("property", "og:url", url);
  if (noindex !== undefined) {
    setMetaTag("name", "robots", noindex ? "noindex, follow" : "index, follow");
  }

  let canonical = document.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", url);
}

// Updates document title, description, canonical, and social meta tags
// per-route so each article gets unique, indexable metadata instead of
// sharing the single generic set hardcoded in index.html.
export function useSEO({ title, description, path }: SEOProps) {
  useEffect(() => {
    applySEO({ title, description, path });
  }, [title, description, path]);
}
