import { MetadataRoute } from 'next';
import { getBaseUrl } from '@/lib/shared/site';
import { datasetGeneratedAt, getChunkPath, getTopicPath, systemChunks, systemTopics } from '@/lib/shared/chunkSlug';
import { getGuidePath, guideSlugs } from '@/components/seo/seoContent';

/**
 * Bump this date whenever the page copy (guides, about page) changes.
 * Never use `new Date()` here: every deploy would claim all URLs changed and Google learns to ignore lastmod.
 */
const pageContentUpdatedAt = new Date('2026-11-30');

const contentUpdatedAt = new Date(Math.max(pageContentUpdatedAt.getTime(), datasetGeneratedAt.getTime()));

// "/luyen-noi" is left out: its canonical is "/", and a sitemap should list canonical URLs only.
const practicePagePaths = ['', '/phan-xa', '/dien-tu', '/kho-tu-vung', '/youtube', '/gioi-thieu'];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();

  const practicePageEntries = practicePagePaths.map((pagePath) => ({
    url: `${baseUrl}${pagePath}`,
    lastModified: contentUpdatedAt
  }));

  const guideEntries = ['/huong-dan', ...guideSlugs.map((guideSlug) => getGuidePath(guideSlug))].map((guidePath) => ({
    url: `${baseUrl}${guidePath}`,
    lastModified: contentUpdatedAt
  }));

  const topicEntries = systemTopics.map((topic) => ({
    url: `${baseUrl}${getTopicPath(topic.topicId)}`,
    lastModified: contentUpdatedAt
  }));

  const chunkEntries = systemChunks.map((chunk) => ({
    url: `${baseUrl}${getChunkPath(chunk)}`,
    lastModified: contentUpdatedAt
  }));

  return [...practicePageEntries, ...guideEntries, ...topicEntries, ...chunkEntries];
}
