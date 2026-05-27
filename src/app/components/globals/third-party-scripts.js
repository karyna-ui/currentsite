import { GTM_ID } from '@/libs/analytics'
import Script from 'next/script'

export function ThirdPartyScripts() {
  if (process.env.NODE_ENV === 'development') return null

  return (
    <>
      <Script
        async
        // strategy="worker"
        src={`https://www.googletagmanager.com/gtag/js?id=${GTM_ID}`}
      />
      <Script
        id="gtm-base"
        // strategy="worker"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GTM_ID}');`,
        }}
      />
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
      {/* Intercom */}
      <Script
        id="intercom-settings"
        dangerouslySetInnerHTML={{
          __html: `
            window.intercomSettings = {
              api_base: "https://api-iam.intercom.io",
              app_id: "vlpbg6pd" // Replace with your Intercom workspace ID
            };
          `,
        }}
      />
      <Script
        id="intercom-script"
        dangerouslySetInnerHTML={{
          __html: `
            (function(){var w=window;var ic=w.Intercom;if(typeof ic==="function"){ic('reattach_activator');ic('update',w.intercomSettings);}else{var d=document;var i=function(){i.c(arguments);};i.q=[];i.c=function(args){i.q.push(args);};w.Intercom=i;var l=function(){var s=d.createElement('script');s.type='text/javascript';s.async=true;s.src='https://widget.intercom.io/widget/YOUR_WORKSPACE_ID';var x=d.getElementsByTagName('script')[0];x.parentNode.insertBefore(s,x);};if(document.readyState==='complete'){l();}else if(w.attachEvent){w.attachEvent('onload',l);}else{w.addEventListener('load',l,false);}}})();
          `,
        }}
      />
    </>
  )
}
