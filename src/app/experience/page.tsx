import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Experience } from "@/components/sections/Experience";

const description =
  "Опыт работы Frontend-разработчика: Ulaev Agency и фриланс — React, Next.js, TypeScript, GSAP, WordPress и REST API.";

export const metadata: Metadata = {
  title: "Опыт работы",
  description,
  alternates: { canonical: "/experience/" },
  openGraph: {
    type: "website",
    url: "/experience/",
    title: "Опыт работы",
    description,
  },
};

export default function ExperiencePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Experience variant="page" />
      </main>
      <Footer />
    </>
  );
}
