import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://github.com/sahiltolani30/Doodle_Portfolio",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
