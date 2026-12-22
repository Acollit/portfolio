import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Experience } from "@/components/sections/Experience";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, socialMetadata } from "@/lib/seo";

const description =
  "Опыт работы Frontend-разработчика: Ulaev Agency и фриланс — React, Next.js, TypeScript, GSAP, WordPress и REST API.";

export const metadata: Metadata = {
  title: "Опыт работы",
  description,
  alternates: { canonical: "/experience/" },
  ...socialMetadata({ title: "Опыт работы", description, path: "/experience/" }),
};

export default function ExperiencePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Главная", path: "/" },
          { name: "Опыт работы", path: "/experience/" },
        ])}
      />
      <Header />
      <main className="flex-1">
        <Experience variant="page" />
      </main>
      <Footer />
    </>
  );
}
