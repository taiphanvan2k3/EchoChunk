import type { Metadata } from "next";
import Link from "next/link";
import { GuideArticleBody } from "@/components/seo/GuideArticleBody";
import { getGuidePath, guideArticles, guideHub, guideSlugs, topicIntros } from "@/components/seo/seoContent";
import { getTopicPath, systemTopics } from "@/lib/shared/chunkSlug";

export const metadata: Metadata = {
  title: guideHub.title,
  description: guideHub.description,
  alternates: { canonical: "/huong-dan" },
  openGraph: { title: `${guideHub.title} | EchoChunk`, description: guideHub.description, url: "/huong-dan" }
};

export default function GuideHubPage() {
  return (
    <article className="seo-page">
      <GuideArticleBody
        heading={guideHub.heading}
        paragraphs={guideHub.paragraphs}
        stepsHeading={guideHub.stepsHeading}
        steps={guideHub.steps}
        faqs={guideHub.faqs}
      >
        <section className="seo-related">
          <h2 className="seo-section-title">Hướng dẫn từng chế độ luyện</h2>
          <ul className="seo-guide-grid">
            {guideSlugs.map((guideSlug) => {
              const guideArticle = guideArticles[guideSlug];
              return (
                <li key={guideSlug}>
                  <Link href={getGuidePath(guideSlug)} className="seo-guide-card">
                    <span className="seo-guide-card-name">{guideArticle.shortName}</span>
                    <span className="seo-guide-card-description">{guideArticle.description}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="seo-related">
          <h2 className="seo-section-title">Cụm từ theo chủ đề</h2>
          <ul className="seo-topic-grid">
            {systemTopics.map((topic) => (
              <li key={topic.topicId}>
                <Link href={getTopicPath(topic.topicId)} className="seo-topic-link">
                  <span>
                    {topic.icon} {topicIntros[topic.topicId]?.vietnameseName ?? topic.topicName}
                  </span>
                  <span className="seo-topic-count">{topic.chunkCount} cụm</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </GuideArticleBody>
    </article>
  );
}
