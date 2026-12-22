import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Projects } from "@/components/sections/Projects";

const description =
  "Все проекты портфолио Frontend-разработчика: готовый сайт-портфолио на Next.js и запланированные SPA и SSR-проекты.";

export const metadata: Metadata = {
  title: "Проекты",
  description,
  alternates: { canonical: "/projects/" },
  openGraph: {
    type: "website",
    url: "/projects/",
    title: "Проекты",
    description,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Projects variant="page" />
      </main>
      <Footer />
    </>
  );
}
