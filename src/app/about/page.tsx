import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { About } from "@/components/sections/About";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, socialMetadata } from "@/lib/seo";

const description =
  "О себе: Frontend-разработчик с опытом 3 года 5 месяцев — React, Next.js, TypeScript, GSAP и WordPress; принципы работы.";

export const metadata: Metadata = {
  title: "Обо мне",
  description,
  alternates: { canonical: "/about/" },
  ...socialMetadata({ title: "Обо мне", description, path: "/about/" }),
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Главная", path: "/" },
          { name: "Обо мне", path: "/about/" },
        ])}
      />
      <Header />
      <main className="flex-1">
        <About variant="page" />
      </main>
      <Footer />
    </>
  );
}
