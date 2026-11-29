import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Luyện Nói Shadowing Tiếng Anh Theo Cụm',
  description:
    'Luyện nói Shadowing chuẩn ngữ điệu người bản xứ với giọng đọc chuẩn Mỹ, phiên âm IPA chi tiết và hệ thống chấm điểm thông minh.',
  // "/" renders the same Shadowing app, so it is the canonical URL for both.
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Luyện Nói Shadowing Tiếng Anh Theo Cụm | EchoChunk',
    description:
      'Luyện nói Shadowing chuẩn ngữ điệu người bản xứ với giọng đọc chuẩn Mỹ và phiên âm IPA chi tiết.',
    url: '/',
  },
};

export default function ShadowingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
