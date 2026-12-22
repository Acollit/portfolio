import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, socialMetadata } from "@/lib/seo";

const description =
  "Контакты Frontend-разработчика: Telegram, почта, резюме на hh.ru, формат работы и занятость. Открыт к предложениям.";

export const metadata: Metadata = {
  title: "Контакты",
  description,
  alternates: { canonical: "/contacts/" },
  ...socialMetadata({ title: "Контакты", description, path: "/contacts/" }),
};

export default function ContactsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Главная", path: "/" },
          { name: "Контакты", path: "/contacts/" },
        ])}
      />
      <Header />
      <main className="flex-1">
        <Contact variant="page" />
      </main>
      <Footer />
    </>
  );
}
