import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ostine-chen.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-03");

  const routes = [
    { path: "", priority: 1 },
    { path: "/resume", priority: 0.8 },
    ...site.projects.map((project) => ({ path: `/work/${project.slug}`, priority: 0.7 })),
    ...site.posts.map((post) => ({ path: `/writing/${post.slug}`, priority: 0.6 })),
  ];

  return routes.map((route) => ({
    url: `${base}${route.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
