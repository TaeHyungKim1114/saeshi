import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "세계와시민 GCP 프로젝트 | 다회용기 주간 리포트",
  description:
    "다회용기 사용 횟수를 입력하면 최근 7일 데이터를 바탕으로 그래프와 주간 리포트를 만들어주는 웹앱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f4fbf7] text-slate-900">
        {children}
      </body>
    </html>
  );
}
