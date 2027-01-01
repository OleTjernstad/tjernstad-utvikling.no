import type { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/site";
import { getAllPosts } from "@/utils/mdx";
import { getAllPrivacyPosts } from "@/utils/privacy.mdx";
import { getAllProjects } from "@/utils/project-mdx";

type Entry = { slug: string; frontmatter: { [key: string]: any } };

const toUrls = (section: string, entries: Entry[]) =>
  entries.map(({ slug, frontmatter }) => ({
    url: `${SITE_URL}/${section}/${slug}`,
    lastModified: frontmatter.update ?? frontmatter.date ?? undefined,
  }));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/slett-konto` },
    ...toUrls("projects", getAllProjects()),
    ...toUrls("posts", getAllPosts()),
    ...toUrls("privacy", getAllPrivacyPosts()),
  ];
}
