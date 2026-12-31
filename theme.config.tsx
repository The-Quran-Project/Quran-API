import { useRouter } from "next/router";
import { DocsThemeConfig } from "nextra-theme-docs";

const SITE_URL = "https://quranapi.pages.dev";
const SOCIAL_IMAGE = `${SITE_URL}/cover.png`;

const config: DocsThemeConfig = {
  i18n: [{ locale: "en", text: "English" }],
  useNextSeoProps() {
    const { asPath } = useRouter();
    const cleanPath = asPath.split(/[?#]/)[0].replace(/\/$/, "");
    const canonical = `${SITE_URL}${cleanPath === "" ? "/" : cleanPath}`;
    const shared = {
      canonical,
      openGraph: {
        url: canonical,
        type: "website",
        images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630, alt: "Quran API" }],
      },
      twitter: {
        cardType: "summary_large_image",
        image: SOCIAL_IMAGE,
      },
    };
    if (asPath !== "/") {
      return {
        titleTemplate: "%s – Quran API",
        ...shared,
      };
    }
    return {
      title: "Quran API - Quran For Everyone, free and without rate limits",
      description:
        "Quran API is a free Quran REST API with no rate limits and no authentication. Get Quran verses, chapters, translations, tafsir and audio recitations in JSON format.",
      ...shared,
    };
  },
  banner: {
    key: "juz-info",
    dismissible: true,
    text: (
      <a href="/getting-started/by-juz" title="Quran API Juz info" className="tracking-wider">
        Quran API now provides <b>Juz</b> info.{" "}
        <span className="text-blue-500">See Here →</span>
      </a>
    ),
  },
  logo: (
    <span className="logo">
      <img src="/logo.svg" width={30} height={30} alt="Quran API Logo" />
      <span>Quran API</span>
    </span>
  ),
  project: {
    link: "https://github.com/The-Quran-Project/Quran-API",
  },
  chat: {
    link: "https://t.me/AlQuranDiscussion",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="currentColor"
          d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
        />
      </svg>
    ),
  },
  docsRepositoryBase:
    "https://github.com/The-Quran-Project/Quran-API/tree/main/",
  footer: {
    text: `© Quran API 2023 - ${new Date().getFullYear()}. All rights reserved`,
  },
  head: function useHead() {
    return (
      <>
        <meta property="og:site_name" content="Quran API" />
        <meta httpEquiv="Content-Language" content="en" />
        <meta name="msapplication-TileColor" content="#000" />
        <meta name="theme-color" content="#000" />
        <meta name="apple-mobile-web-app-title" content="Quran API" />
        {/* Structured data for rich results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  url: `${SITE_URL}/`,
                  name: "Quran API",
                  description:
                    "Free Quran API with no rate limit. Get Quran verses, chapters, translations, tafsir and audio recitations in JSON format.",
                  inLanguage: "en",
                },
                {
                  "@type": "SoftwareApplication",
                  "@id": `${SITE_URL}/#software`,
                  name: "Quran API",
                  applicationCategory: "DeveloperApplication",
                  operatingSystem: "Any",
                  url: `${SITE_URL}/`,
                  description:
                    "Open-source REST API for the Quran. Provides verses, chapters, translations, tafsir and audio recitations in JSON format with no rate limit.",
                  offers: {
                    "@type": "Offer",
                    price: "0",
                    priceCurrency: "USD",
                  },
                  license: "https://opensource.org/licenses/MIT",
                },
              ],
            }),
          }}
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link
          rel="icon"
          href="/favicon-dark.svg"
          type="image/svg+xml"
          media="(prefers-color-scheme: dark)"
        />

        {/* Google Search Console */}
        <meta
          name="google-site-verification"
          content="WPPXho-ehsTzL41OYAECiVP8ilWMxfxjHtHwQUsu1FU"
        />
        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-E4NHC60EWC"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-E4NHC60EWC');`,
          }}
        />
      </>
    );
  },
  sidebar: {
    titleComponent({ title, type }) {
      if (type === "separator") {
        return <span className="cursor-default">{title}</span>;
      }
      return <>{title}</>;
    },
    defaultMenuCollapseLevel: 2,
    toggleButton: true,
  },
  toc: {
    backToTop: true,
  },
};

export default config;
