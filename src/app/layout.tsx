import type { Metadata } from 'next';
import './globals.css';

const title = '현승범 | 프론트엔드 개발자 이력서';
const description =
  '44Labs에서 골프 회원권 거래 플랫폼 그린판다의 어드민, 공식 사이트, 웹을 만드는 프론트엔드 개발자 현승범의 이력서입니다.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    images: [
      {
        url: '/og-image.png',
        width: 800,
        height: 600,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
