import Script from "next/script";

/**
 * Подключает Яндекс.Метрику автоматически, как только в Vercel Environment Variables
 * указана переменная `NEXT_PUBLIC_YANDEX_METRIKA_ID` (например `98765432`).
 * Пока переменная не задана — компонент ничего не рендерит (0 КБ нагрузки).
 */
export function YandexMetrika() {
  const metrikaId = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID?.trim();
  if (!metrikaId || !/^\d+$/.test(metrikaId)) {
    return null;
  }

  return (
    <Script id="yandex-metrika" strategy="afterInteractive">
      {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
m[i].l=1*new Date();
for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
ym(${metrikaId}, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true, webvisor:true });`}
    </Script>
  );
}
