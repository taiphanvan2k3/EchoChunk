import dataset from "@/data/speaking-chunks.json";
import type { ChunksDataset, SpeakingChunk, TopicMeta } from "@/types";

const chunksDataset = dataset as ChunksDataset;

/**
 * Turns a chunk phrase into a URL slug: "Walk someone through something" -> "walk-someone-through-something".
 * Vietnamese diacritics are stripped so the slug stays ASCII.
 */
export function slugifyChunk(chunkText: string): string {
  return chunkText
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const chunksBySlug = new Map<string, SpeakingChunk>(
  chunksDataset.chunks.map((chunk) => [slugifyChunk(chunk.chunk), chunk])
);

/** Date the system dataset was last regenerated; used as sitemap lastmod. */
export const datasetGeneratedAt = new Date(chunksDataset.generatedAt);

export const systemTopics: TopicMeta[] = chunksDataset.topics;

export const systemChunks: SpeakingChunk[] = chunksDataset.chunks;

export function getChunkPath(chunk: SpeakingChunk): string {
  return `/cum-tu/${slugifyChunk(chunk.chunk)}`;
}

export function getTopicPath(topicId: string): string {
  return `/chu-de/${topicId}`;
}

export function findChunkBySlug(slug: string): SpeakingChunk | undefined {
  return chunksBySlug.get(slug);
}

export function findTopic(topicId: string): TopicMeta | undefined {
  return systemTopics.find((topic) => topic.topicId === topicId);
}

export function getTopicChunks(topicId: string): SpeakingChunk[] {
  return systemChunks.filter((chunk) => chunk.topicId === topicId);
}

/** Chunks in the same topic, nearest by position first, excluding the chunk itself. */
export function getRelatedChunks(chunk: SpeakingChunk, limit = 6): SpeakingChunk[] {
  const topicChunks = getTopicChunks(chunk.topicId).filter((c) => c.id !== chunk.id);
  return topicChunks
    .sort((a, b) => Math.abs(a.number - chunk.number) - Math.abs(b.number - chunk.number))
    .slice(0, limit);
}

/** Groups a topic's chunks by their section title, keeping dataset order. */
export function groupChunksBySection(chunks: SpeakingChunk[]): { sectionTitle: string; chunks: SpeakingChunk[] }[] {
  const sections = new Map<string, SpeakingChunk[]>();
  for (const chunk of chunks) {
    const sectionTitle = chunk.sectionTitle ?? "Cụm từ khác";
    const sectionChunks = sections.get(sectionTitle) ?? [];
    sectionChunks.push(chunk);
    sections.set(sectionTitle, sectionChunks);
  }
  return Array.from(sections, ([sectionTitle, sectionChunks]) => ({ sectionTitle, chunks: sectionChunks }));
}
