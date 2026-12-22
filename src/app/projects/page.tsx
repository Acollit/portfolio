import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Projects } from "@/components/sections/Projects";
import { JsonLd } from "@/components/seo/JsonLd";
import { projects } from "@/data/projects";
import { breadcrumbJsonLd, socialMetadata } from "@/lib/seo";

const description = `Все проекты портфолио Frontend-разработчика: ${projects.length} работ — личные пет-проекты, коммерческие сайты и интернет-магазины, учебные лендинги.`;

export const metadata: Metadata = {
  title: "Проекты",
  description,
  alternates: { canonical: "/projects/" },
  ...socialMetadata({ title: "Проекты", description, path: "/projects/" }),
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Главная", path: "/" },
          { name: "Проекты", path: "/projects/" },
        ])}
      />
      <Header />
      <main className="flex-1">
        <Projects variant="page" />
      </main>
      <Footer />
    </>
  );
}
