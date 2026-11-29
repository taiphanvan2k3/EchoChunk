import Link from "next/link";
import { topicIntros } from "@/components/seo/seoContent";
import { getTopicPath, systemTopics } from "@/lib/shared/chunkSlug";

const practiceLinks = [
  { href: "/", label: "Shadowing" },
  { href: "/dien-tu", label: "Điền từ" },
  { href: "/phan-xa", label: "Phản xạ 5 giây" },
  { href: "/youtube", label: "Học qua YouTube" }
];

const learnLinks = [
  { href: "/huong-dan", label: "Hướng dẫn" },
  { href: "/kho-tu-vung", label: "Kho từ vựng" },
  { href: "/gioi-thieu", label: "Giới thiệu" }
];

/** Slim site-wide footer: crawlable links to guides and topic pages, kept visually quiet below the app. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <span className="site-footer-name">EchoChunk</span>
          <span>Học nói tiếng Anh theo cụm, miễn phí.</span>
        </div>

        <nav className="site-footer-column" aria-label="Luyện tập">
          <span className="site-footer-heading">Luyện tập</span>
          {practiceLinks.map((practiceLink) => (
            <Link key={practiceLink.href} href={practiceLink.href}>
              {practiceLink.label}
            </Link>
          ))}
        </nav>

        <nav className="site-footer-column" aria-label="Tìm hiểu">
          <span className="site-footer-heading">Tìm hiểu</span>
          {learnLinks.map((learnLink) => (
            <Link key={learnLink.href} href={learnLink.href}>
              {learnLink.label}
            </Link>
          ))}
        </nav>

        <nav className="site-footer-column site-footer-topics" aria-label="Chủ đề">
          <span className="site-footer-heading">Chủ đề</span>
          <div className="site-footer-topic-list">
            {systemTopics.map((topic) => (
              <Link key={topic.topicId} href={getTopicPath(topic.topicId)}>
                {topicIntros[topic.topicId]?.vietnameseName ?? topic.topicName}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </footer>
  );
}
