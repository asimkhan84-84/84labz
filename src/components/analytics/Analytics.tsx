import Script from 'next/script';

export default function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;

  return (
    <>
      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', ${JSON.stringify(gaId)}, { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}

      {plausibleDomain ? (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      ) : null}

      {posthogKey ? (
        <Script id="posthog-analytics" strategy="afterInteractive">
          {`
            (function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){
            function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){
            t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript";
            p.async=!0;p.src=(s.api_host||"https://us.i.posthog.com")+"/static/array.js";
            (r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;
            void 0!==a?u=e[a]=[]:a="posthog";u.people=u.people||[];u.toString=function(t){
            var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e};u.people.toString=function(){
            return u.toString(1)+".people (stub)"};o="capture identify alias people.set people.set_once reset opt_out_capturing opt_in_capturing has_opted_out_capturing has_opted_in_capturing".split(" ");
            for(n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)})(document,window.posthog||[]);
            posthog.init(${JSON.stringify(posthogKey)}, {
              api_host: "https://us.i.posthog.com",
              capture_pageview: true,
              persistence: "localStorage"
            });
          `}
        </Script>
      ) : null}
    </>
  );
}
