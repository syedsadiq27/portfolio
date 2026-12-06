import type { MetadataRoute } from "next";
import { getCollectionItems } from "@/lib/collections";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/blogs",
    "/projects",
    "/experiments",
    "/books",
    "/beyond-tech",
    "/beyond-tech/photography",
    "/beyond-tech/travel",
    "/beyond-tech/poetry",
    "/bucket-list",
    "/idea-graveyard",
  ].map((route) => ({
    url: `${base}${route}`,
  }));

  const blogRoutes = getAllPosts()
    .filter((p) => !p.draft)
    .map((p) => ({
      url: `${base}/blogs/${p.slug}`,
      lastModified: p.updated ?? p.date ?? undefined,
    }));

  const collections: { folder: string; prefix: string }[] = [
    { folder: "experiments", prefix: "/experiments" },
    { folder: "idea-graveyard", prefix: "/idea-graveyard" },
    { folder: "books", prefix: "/books" },
    { folder: "beyond-tech/photography", prefix: "/beyond-tech/photography" },
    { folder: "beyond-tech/travel", prefix: "/beyond-tech/travel" },
    { folder: "beyond-tech/poetry", prefix: "/beyond-tech/poetry" },
  ];

  const collectionRoutes = collections.flatMap(({ folder, prefix }) =>
    getCollectionItems(folder)
      .filter((item) => !item.draft)
      .map((item) => ({
        url: `${base}${prefix}/${item.slug}`,
        lastModified: item.updated ?? item.date ?? undefined,
      }))
  );

  return [...staticRoutes, ...blogRoutes, ...collectionRoutes];
}
