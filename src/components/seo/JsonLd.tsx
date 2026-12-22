/**
 * Вставка JSON-LD в разметку. Экранируем «<», чтобы строка не могла закрыть тег script
 * (рекомендация из гайда Next.js «How to implement JSON-LD»).
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
