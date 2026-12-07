"use client";

import Script from "next/script";

const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID;

export default function GoogleScripts() {
  if (!GOOGLE_TAG_ID) {
    console.warn("Google Tag ID is missing in environment variables.");
    return null;
  }

  return (
    <>
      {/* 1. External Google Tag Manager Script */}
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`}
      />

      {/* 2. Inline dataLayer Script */}
      <Script
        id="google-tag-manager-inline"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            // Note: If you are using GA4 instead of GTM, you would uncomment the line below:
            // gtag('config', '${GOOGLE_TAG_ID}');
          `,
        }}
      />

      {/* 3. Google Tag Manager Noscript Fallback */}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GOOGLE_TAG_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}