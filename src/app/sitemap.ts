import type { MetadataRoute } from "next";

// Solo rutas que existen en este proyecto. Añade las demás cuando se creen.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://tarraula.us/", changeFrequency: "monthly", priority: 1 }];
}
