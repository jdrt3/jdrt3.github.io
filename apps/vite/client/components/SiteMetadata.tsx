import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { assetPath } from "../lib/assetPath";

const title = "John The Artisan — Video, Motion & Graphic Design | SOL";
const description = "The creative portfolio of John The Artisan. Explore video editing, motion design, and graphic identities made with intention, rhythm, and a little soul.";

function meta(selector: string, attributes: Record<string, string>, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    Object.entries(attributes).forEach(([name, value]) => element!.setAttribute(name, value));
    document.head.appendChild(element);
  }
  element.content = content;
}

/** Resolve the actual publishing origin and mount path; never advertise an
 * unconfirmed custom domain or preserve tracking queries in the canonical. */
export function SiteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const home = new URL(import.meta.env.BASE_URL, document.baseURI).href;
    const image = new URL(assetPath("mercury-stock/adobe-stock-230537992-37e175b65613.jpg"), document.baseURI).href;
    const missing = pathname !== "/";
    const pageTitle = missing ? "Page not found — John The Artisan | SOL" : title;
    document.title = pageTitle;
    meta('meta[name="robots"]', { name: "robots" }, missing ? "noindex, follow" : "index, follow");
    meta('meta[property="og:title"]', { property: "og:title" }, pageTitle);
    meta('meta[property="og:url"]', { property: "og:url" }, home);
    meta('meta[property="og:image"]', { property: "og:image" }, image);
    meta('meta[name="twitter:image"]', { name: "twitter:image" }, image);
    meta('meta[name="twitter:title"]', { name: "twitter:title" }, pageTitle);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = home;

    const structuredData = document.getElementById("portfolio-structured-data");
    if (structuredData) structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "SOL — John The Artisan",
      url: home,
      description,
      inLanguage: "en",
      creator: { "@type": "Person", name: "John The Artisan" },
    });
  }, [pathname]);
  return null;
}
