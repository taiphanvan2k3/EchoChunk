import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideArticleBody } from "@/components/seo/GuideArticleBody";
import { getGuidePath, guideArticles, guideSlugs, type GuideSlug } from "@/components/seo/seoContent";

export const dynamicParams = false;

export function generateStaticParams() {
  return guideSlugs.map((guideSlug) => ({ guideSlug }));
}

function findGuideArticle(guideSlug: string) {
  return guideSlugs.includes(guideSlug as GuideSlug) ? guideArticles[guideSlug as GuideSlug] : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ guideSlug: string }> }): Promise<Metadata> {
  const { guideSlug } = await params;
  const guideArticle = findGuideArticle(guideSlug);
  if (!guideArticle) return {};

  const guidePath = getGuidePath(guideSlug as GuideSlug);
  return {
    title: guideArticle.title,
    description: guideArticle.description,
    alternates: { canonical: guidePath },
    openGraph: { title: `${guideArticle.title} | EchoChunk`, description: guideArticle.description, url: guidePath }
  };
}

export default async function GuideArticlePage({ params }: { params: Promise<{ guideSlug: string }> }) {
  const { guideSlug } = await params;
  const guideArticle = findGuideArticle(guideSlug);
  if (!guideArticle) notFound();

  const otherGuideSlugs = guideSlugs.filter((otherSlug) => otherSlug !== guideSlug);

  return (
    <article className="seo-page">
      <nav className="seo-breadcrumb" aria-label="Breadcrumb">
        <Link href="/huong-dan">Hướng dẫn</Link>
        <span aria-hidden="true">›</span>
        <span>{guideArticle.shortName}</span>
      </nav>

      <GuideArticleBody
        heading={guideArticle.heading}
        paragraphs={guideArticle.paragraphs}
        stepsHeading={guideArticle.stepsHeading}
        steps={guideArticle.steps}
        faqs={guideArticle.faqs}
      >
        <section className="seo-cta">
          <p className="seo-body">Luyện ngay trên trình duyệt, miễn phí, không cần cài đặt.</p>
          <div className="seo-cta-actions">
            <Link href={guideArticle.practicePath} className="seo-button seo-button-primary">
              {guideArticle.practiceLabel} →
            </Link>
          </div>
        </section>
      </GuideArticleBody>

      <section className="seo-related">
        <h2 className="seo-section-title">Hướng dẫn khác</h2>
        <ul className="seo-guide-grid">
          {otherGuideSlugs.map((otherSlug) => (
            <li key={otherSlug}>
              <Link href={getGuidePath(otherSlug)} className="seo-guide-card">
                <span className="seo-guide-card-name">{guideArticles[otherSlug].shortName}</span>
                <span className="seo-guide-card-description">{guideArticles[otherSlug].description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
