import type { MetadataRoute } from 'next'
import { getAllVehicleSlugs } from '@/lib/data/vehicles'
import { getAllBlogSlugs } from '@/lib/data/blog'
import { POPULAR_COMPARISONS, SITE_URL, SUPPORTED_CITIES } from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [vehicleSlugs, blogSlugs] = await Promise.all([
    getAllVehicleSlugs(),
    getAllBlogSlugs(),
  ])

  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_URL}/vehicles`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/tools/wizard`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/compare`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/tools/tco`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${SITE_URL}/tools/subsidy`, lastModified: now, changeFrequency: 'weekly', priority: 0.75 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
  ]

  const vehicleRoutes: MetadataRoute.Sitemap = vehicleSlugs.map((slug) => ({
    url: `${SITE_URL}/vehicles/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }))

  const rangeTestRoutes: MetadataRoute.Sitemap = vehicleSlugs.map((slug) => ({
    url: `${SITE_URL}/range-test/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  const compareRoutes: MetadataRoute.Sitemap = POPULAR_COMPARISONS.map(({ slugs }) => ({
    url: `${SITE_URL}/compare?v=${slugs.join(',')}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  const blogRoutes: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const cityRoutes: MetadataRoute.Sitemap = SUPPORTED_CITIES.map((c) => ({
    url: `${SITE_URL}/city/${c.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.65,
  }))

  return [
    ...staticRoutes,
    ...vehicleRoutes,
    ...rangeTestRoutes,
    ...compareRoutes,
    ...blogRoutes,
    ...cityRoutes,
  ]
}
