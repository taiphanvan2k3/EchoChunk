import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { topicIntros } from "@/components/seo/seoContent";
import {
  findTopic,
  getChunkPath,
  getTopicChunks,
  getTopicPath,
  groupChunksBySection,
  systemTopics
} from "@/lib/shared/chunkSlug";

export const dynamicParams = false;

export function generateStaticParams() {
  return systemTopics.map((topic) => ({ topicId: topic.topicId }));
}

export async function generateMetadata({ params }: { params: Promise<{ topicId: string }> }): Promise<Metadata> {
  const { topicId } = await params;
  const topic = findTopic(topicId);
  if (!topic) return {};

  const topicIntro = topicIntros[topic.topicId];
  const title = `${topic.chunkCount} cụm từ tiếng Anh giao tiếp chủ đề ${topicIntro?.vietnameseName ?? topic.topicName}`;
  const description = `${topicIntro?.summary ?? ""} Kèm nghĩa tiếng Việt, câu ví dụ thực tế và phiên âm IPA chuẩn Mỹ.`.trim();

  return {
    title,
    description,
    alternates: { canonical: getTopicPath(topic.topicId) },
    openGraph: { title: `${title} | EchoChunk`, description, url: getTopicPath(topic.topicId) }
  };
}

export default async function TopicPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = await params;
  const topic = findTopic(topicId);
  if (!topic) notFound();

  const topicIntro = topicIntros[topic.topicId];
  const sections = groupChunksBySection(getTopicChunks(topic.topicId));
  const otherTopics = systemTopics.filter((otherTopic) => otherTopic.topicId !== topic.topicId);

  return (
    <article className="seo-page seo-page-wide">
      <nav className="seo-breadcrumb" aria-label="Breadcrumb">
        <Link href="/kho-tu-vung">Kho từ vựng</Link>
        <span aria-hidden="true">›</span>
        <span>{topic.topicName}</span>
      </nav>

      <header className="seo-topic-header">
        <h1 className="seo-title">
          {topic.icon} {topic.chunkCount} cụm từ tiếng Anh chủ đề {topicIntro?.vietnameseName ?? topic.topicName}
        </h1>
        {topicIntro && <p className="seo-lead">{topicIntro.summary}</p>}
        <p className="seo-body">
          Mỗi cụm từ đều đi kèm nghĩa tiếng Việt, một câu ví dụ thực tế, bản dịch và phiên âm IPA chuẩn Mỹ. Bấm vào cụm
          bất kỳ để xem cách dùng chi tiết, hoặc luyện cả chủ đề bằng Shadowing để nói trôi chảy hơn.
        </p>
        <div className="seo-cta-actions">
          <Link href="/luyen-noi" className="seo-button seo-button-primary">
            Luyện nói chủ đề này →
          </Link>
        </div>
      </header>

      {sections.map((section) => (
        <section key={section.sectionTitle} className="seo-related">
          <h2 className="seo-section-title">{section.sectionTitle}</h2>
          <ul className="seo-chunk-list">
            {section.chunks.map((chunk) => (
              <li key={chunk.id}>
                <Link href={getChunkPath(chunk)} className="seo-chunk-row">
                  <span className="seo-chunk-row-text">{chunk.chunk}</span>
                  <span className="seo-chunk-row-meaning">{chunk.meaning}</span>
                  <span className="seo-level-badge">{chunk.level}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="seo-related">
        <h2 className="seo-section-title">Chủ đề khác</h2>
        <ul className="seo-topic-grid">
          {otherTopics.map((otherTopic) => (
            <li key={otherTopic.topicId}>
              <Link href={getTopicPath(otherTopic.topicId)} className="seo-topic-link">
                <span>
                  {otherTopic.icon} {topicIntros[otherTopic.topicId]?.vietnameseName ?? otherTopic.topicName}
                </span>
                <span className="seo-topic-count">{otherTopic.chunkCount} cụm</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
