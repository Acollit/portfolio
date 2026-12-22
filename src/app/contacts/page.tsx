import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";

const description =
  "Контакты Frontend-разработчика: Telegram, почта, резюме на hh.ru, формат работы и занятость. Открыт к предложениям.";

export const metadata: Metadata = {
  title: "Контакты",
  description,
  alternates: { canonical: "/contacts/" },
  openGraph: {
    type: "website",
    url: "/contacts/",
    title: "Контакты",
    description,
  },
};

export default function ContactsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Contact variant="page" />
      </main>
      <Footer />
    </>
  );
}
