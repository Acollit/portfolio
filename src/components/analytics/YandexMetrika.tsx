import Script from "next/script";

/**
 * ID счётчика Яндекс.Метрики. По умолчанию — боевой счётчик сайта acollit.ru;
 * переопределяется переменной NEXT_PUBLIC_YM_ID при сборке (см. .env.example).
 */
const YM_ID = (process.env.NEXT_PUBLIC_YM_ID ?? "109289670").replace(/\D/g, "");

/*
 * Код счётчика Яндекс.Метрики (Вебвизор, карта кликов, ecommerce в dataLayer).
 *  - strategy="afterInteractive": скрипт Метрики грузится после гидратации и не блокирует отрисовку;
 *  - ssr: true — учёт клиентских переходов по History API. Это важно для нашего SPA-перехода
 *    между страницами без перезагрузки (next/link + router.push): иначе Метрика видела бы
 *    только первый заход, а переходы по разделам не считались бы как просмотры.
 */
const initScript = `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=${YM_ID}', 'ym');ym(${YM_ID}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});`;

export function YandexMetrika() {
  // Пустой или некорректный ID — счётчик не подключаем
  if (!YM_ID) return null;

  return (
    <>
      <Script id="yandex-metrika" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: initScript }} />
      <noscript>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- пиксель-счётчик для посетителей без JS, как в штатном коде Метрики */}
          <img
            src={`https://mc.yandex.ru/watch/${YM_ID}`}
            style={{ position: "absolute", left: "-9999px" }}
            alt=""
          />
        </div>
      </noscript>
    </>
  );
}
