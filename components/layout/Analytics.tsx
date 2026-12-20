import Script from 'next/script';
import { analytics } from '@/lib/analytics';

const SAFE_ID = /^[A-Za-z0-9-]+$/;

/** Google Analytics 4 and Microsoft Clarity, loaded after the page is interactive. Renders nothing when switched off. */
export function Analytics() {
  const ga = SAFE_ID.test(analytics.gaId) ? analytics.gaId : '';
  const clarity = SAFE_ID.test(analytics.clarityId) ? analytics.clarityId : '';
  return (
    <>
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      )}
      {clarity && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarity}");`}
        </Script>
      )}
    </>
  );
}
