import Script from 'next/script'

const PYLON_APP_ID = process.env.NEXT_PUBLIC_PYLON_APP_ID

export function ThirdPartyScripts() {
  if (process.env.NODE_ENV === 'development') return null

  return (
    <>
      {/* NOTE: the GTM container itself is loaded once in layout.tsx via
          <GoogleTagManager/>. Loading gtag.js with the GTM id here as well
          double-loaded ~330KB of tag scripts and risked double-counting. */}
      <Script
        id="twitter-conversion"
        dangerouslySetInnerHTML={{
          __html: `
!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','on13s');`,
        }}
      />
      <Script
        id="hs-cross-domain"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `window._hsq = window._hsq || [];
window._hsq.push(["setTargetedDomains", ["hyperbolic.xyz", "app.hyperbolic.xyz", "hyperbolic.ai", "app.hyperbolic.ai"]]);`,
        }}
      />
      <Script
        id="hs-script-loader"
        async
        defer
        src="//js.hs-scripts.com/44996104.js"
      />
      {/* Pylon support chat. Hidden when NEXT_PUBLIC_PYLON_APP_ID is unset. */}
      {PYLON_APP_ID && (
        <>
          <Script
            id="pylon-settings"
            dangerouslySetInnerHTML={{
              __html: `window.pylon = { chat_settings: { app_id: ${JSON.stringify(
                PYLON_APP_ID,
              )} } };`,
            }}
          />
          <Script
            id="pylon-widget"
            async
            src={`https://widget.usepylon.com/widget/${PYLON_APP_ID}`}
          />
        </>
      )}
    </>
  )
}
