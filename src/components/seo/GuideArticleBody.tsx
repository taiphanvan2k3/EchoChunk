import type { GuideFaq } from "./seoContent";

interface GuideArticleBodyProps {
  heading: string;
  paragraphs: string[];
  stepsHeading: string;
  steps: string[];
  faqs: GuideFaq[];
  /** Rendered between the steps and the FAQ, e.g. a call to action or topic links. */
  children?: React.ReactNode;
}

/** Shared article layout for /huong-dan pages: lead text, numbered steps and an FAQ with FAQPage JSON-LD. */
export function GuideArticleBody({ heading, paragraphs, stepsHeading, steps, faqs, children }: GuideArticleBodyProps) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };

  const [leadParagraph, ...bodyParagraphs] = paragraphs;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className="seo-topic-header">
        <h1 className="seo-title">{heading}</h1>
        {leadParagraph && <p className="seo-lead">{leadParagraph}</p>}
      </header>

      {bodyParagraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="seo-body">
          {paragraph}
        </p>
      ))}

      <section className="seo-related">
        <h2 className="seo-section-title">{stepsHeading}</h2>
        <ol className="seo-steps">
          {steps.map((step, stepIndex) => (
            <li key={step} className="seo-step">
              <span className="seo-step-number">{stepIndex + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {children}

      <section className="seo-related">
        <h2 className="seo-section-title">Câu hỏi thường gặp</h2>
        <div className="seo-faq">
          {faqs.map((faq) => (
            <details key={faq.question} className="seo-faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
