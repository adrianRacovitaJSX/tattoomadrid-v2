import type { MetadataRoute } from 'next';
import { sanityFetch } from '@/sanity/lib/fetch';
import { sitemapPostsQuery } from '@/sanity/lib/queries';
import { STYLES } from '@/lib/styles';
import { ARTISTS, artistIsReady } from '@/lib/artists';
import { PIECES, piecesByArtist, piecesByStyle } from '@/lib/portfolio';

// Sitemap de imágenes: los trabajos del portfolio para Google Imágenes.
const img = (srcs: string[]) => srcs.map((src) => `${SITE_URL}${src}`);

const SITE_URL = 'https://tattoomadrid.com';

// Fecha estable de la última actualización mayor del sitio.
// Cambiarla manualmente cuando se actualice contenido comercial — Google
// penaliza dateModified sin cambio real (Glenn Gabe / Google Search Central).
const SITE_LAST_UPDATED = new Date('2026-10-28');

const COMMERCIAL_LASTMOD: Record<string, Date> = {
  '/': SITE_LAST_UPDATED,
  '/servicios': SITE_LAST_UPDATED,
  '/reservar': SITE_LAST_UPDATED,
  '/blog': SITE_LAST_UPDATED,
  '/landing/mini-tattoos': new Date('2026-09-21'),
  '/landing/mangas': new Date('2026-09-21'),
};

type SitemapPost = {
  slug: string;
  publishedAt: string;
  _updatedAt: string;
};

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await sanityFetch<SitemapPost[]>(sitemapPostsQuery, {
    tags: ['post', 'sitemap'],
    revalidate: 300,
  });

  const latestBlogDate =
    posts.length > 0
      ? new Date(
          posts
            .map((p) => p._updatedAt || p.publishedAt)
            .sort()
            .pop() as string
        )
      : SITE_LAST_UPDATED;

  const commercial: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: COMMERCIAL_LASTMOD['/'],
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/servicios`,
      lastModified: COMMERCIAL_LASTMOD['/servicios'],
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/reservar`,
      lastModified: COMMERCIAL_LASTMOD['/reservar'],
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/financiar-tatuaje`,
      lastModified: new Date('2026-12-14'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    // Páginas del rediseño (2026-10-28)
    ...['/tatuajes', '/artistas', '/precios', '/ofertas', '/piercing-madrid'].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      ...(path === '/tatuajes' ? { images: img(PIECES.map((p) => p.src)) } : {}),
    })),
    ...STYLES.map((style) => ({
      url: `${SITE_URL}/tatuajes/${style.slug}`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      images: img(piecesByStyle(style.slug).map((p) => p.src)),
    })),
    // Solo artistas con portfolio publicado (los demás van con noindex).
    ...ARTISTS.filter(artistIsReady).map((artist) => ({
      url: `${SITE_URL}/artistas/${artist.slug}`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: img(piecesByArtist(artist.slug).map((p) => p.src)),
    })),
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestBlogDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/landing/mini-tattoos`,
      lastModified: COMMERCIAL_LASTMOD['/landing/mini-tattoos'],
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/landing/mangas`,
      lastModified: COMMERCIAL_LASTMOD['/landing/mangas'],
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const blog: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post._updatedAt || post.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...commercial, ...blog];
}
