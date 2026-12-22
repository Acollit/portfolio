import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { About } from "@/components/sections/About";

const description =
  "О себе: Frontend-разработчик с опытом 3 года 5 месяцев — React, Next.js, TypeScript, GSAP и WordPress; принципы работы.";

export const metadata: Metadata = {
  title: "Обо мне",
  description,
  alternates: { canonical: "/about/" },
  openGraph: {
    type: "website",
    url: "/about/",
    title: "Обо мне",
    description,
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <About variant="page" />
      </main>
      <Footer />
    </>
  );
}
