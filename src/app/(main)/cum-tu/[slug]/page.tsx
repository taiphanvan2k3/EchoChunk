import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SpeakButton } from "@/components/seo/SpeakButton";
import { formatMarkdown } from "@/lib/shared/formatMarkdown";
import { getBaseUrl } from "@/lib/shared/site";
import {
  findChunkBySlug,
  getChunkPath,
  getRelatedChunks,
  getTopicPath,
  slugifyChunk,
  systemChunks
} from "@/lib/shared/chunkSlug";

export const dynamicParams = false;

export function generateStaticParams() {
  return systemChunks.map((chunk) => ({ slug: slugifyChunk(chunk.chunk) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const chunk = findChunkBySlug(slug);
  if (!chunk) return {};

  const title = `"${chunk.chunk}" nghĩa là gì? Cách dùng & ví dụ`;
  const description = `"${chunk.chunk}" nghĩa là ${chunk.meaning.toLowerCase()}. Ví dụ: ${chunk.cleanExample} — ${chunk.translation}`;
  const chunkPath = getChunkPath(chunk);

  return {
    title,
    description: description.slice(0, 300),
    alternates: { canonical: chunkPath },
    openGraph: { title: `${title} | EchoChunk`, description: description.slice(0, 200), url: chunkPath }
  };
}

/** Strips single-asterisk italics the dataset uses in `context`, keeping **bold** and `code`. */
function cleanContextText(contextText: string): string {
  return contextText.replace(/(^|[^*])\*(?!\*)([^*]+)\*(?!\*)/g, "$1$2");
}

export default async function ChunkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chunk = findChunkBySlug(slug);
  if (!chunk) notFound();

  const relatedChunks = getRelatedChunks(chunk);
  const baseUrl = getBaseUrl();
  const chunkUrl = `${baseUrl}${getChunkPath(chunk)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      name: chunk.chunk,
      description: `${chunk.meaning}. ${chunk.cleanExample}`,
      inLanguage: "en",
      url: chunkUrl,
      inDefinedTermSet: {
        "@type": "DefinedTermSet",
        name: `${chunk.topicName} — EchoChunk Speaking Chunks`,
        url: `${baseUrl}${getTopicPath(chunk.topicId)}`
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Kho từ vựng", item: `${baseUrl}/kho-tu-vung` },
        { "@type": "ListItem", position: 2, name: chunk.topicName, item: `${baseUrl}${getTopicPath(chunk.topicId)}` },
        { "@type": "ListItem", position: 3, name: chunk.chunk, item: chunkUrl }
      ]
    }
  ];

  return (
    <article className="seo-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="seo-breadcrumb" aria-label="Breadcrumb">
        <Link href="/kho-tu-vung">Kho từ vựng</Link>
        <span aria-hidden="true">›</span>
        <Link href={getTopicPath(chunk.topicId)}>
          {chunk.topicIcon} {chunk.topicName}
        </Link>
      </nav>

      <header className="seo-chunk-header">
        <h1 className="seo-title">{chunk.chunk}</h1>
        <div className="seo-chunk-meta">
          {chunk.chunkIpa && <span className="seo-ipa">{chunk.chunkIpa}</span>}
          <span className="seo-level-badge">{chunk.level}</span>
          <SpeakButton speechText={chunk.chunk} label={`Nghe phát âm "${chunk.chunk}"`} />
        </div>
      </header>

      <section className="seo-card">
        <h2 className="seo-card-label">Nghĩa</h2>
        <p className="seo-meaning">{chunk.meaning}</p>
      </section>

      <section className="seo-card">
        <h2 className="seo-card-label">Câu ví dụ</h2>
        <p className="seo-example">
          {formatMarkdown(chunk.exampleSentence)}
          <SpeakButton speechText={chunk.cleanExample} label="Nghe câu ví dụ" />
        </p>
        {chunk.sentenceIpa && <p className="seo-ipa seo-sentence-ipa">{chunk.sentenceIpa}</p>}
        <p className="seo-translation">{chunk.translation}</p>
      </section>

      {chunk.context && (
        <section className="seo-card">
          <h2 className="seo-card-label">Khi nào dùng</h2>
          <p className="seo-body">{formatMarkdown(cleanContextText(chunk.context))}</p>
        </section>
      )}

      <section className="seo-cta">
        <p className="seo-body">
          Đọc hiểu là chưa đủ. Hãy nói to câu ví dụ trên vài lần, nghe lại giọng mẫu chuẩn Mỹ rồi nhại theo đúng ngữ điệu
          cho tới khi bạn bật ra cụm <strong>{chunk.chunk}</strong> mà không cần dịch trong đầu.
        </p>
        <div className="seo-cta-actions">
          <Link href="/luyen-noi" className="seo-button seo-button-primary">
            Luyện Shadowing miễn phí →
          </Link>
          <Link href="/phan-xa" className="seo-button">
            Luyện phản xạ 5 giây
          </Link>
        </div>
      </section>

      {relatedChunks.length > 0 && (
        <section className="seo-related">
          <h2 className="seo-section-title">
            Cụm từ cùng chủ đề {chunk.topicIcon} {chunk.topicName}
          </h2>
          <ul className="seo-chunk-list">
            {relatedChunks.map((relatedChunk) => (
              <li key={relatedChunk.id}>
                <Link href={getChunkPath(relatedChunk)} className="seo-chunk-row">
                  <span className="seo-chunk-row-text">{relatedChunk.chunk}</span>
                  <span className="seo-chunk-row-meaning">{relatedChunk.meaning}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={getTopicPath(chunk.topicId)} className="seo-link">
            Xem tất cả cụm từ chủ đề này →
          </Link>
        </section>
      )}
    </article>
  );
}
