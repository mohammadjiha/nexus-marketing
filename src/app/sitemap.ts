import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PAGES = ["", "/support", "/terms", "/delete-account"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/en"].flatMap((prefix) => PAGES.map((page) => ({ url: `${SITE_URL}${prefix}${page}` }))),
    // One page for both languages, kept by hand in the app's repository.
    { url: `${SITE_URL}/privacy` },
  ];
}
