import Script from "next/script";
import type { Metadata } from "next";
import { socialMeta } from "@/lib/socialMeta";

import { BreadcrumbSchemaScript } from "@/components/BreadcrumbSchemaScript";
import { loadLegacyPageWithSiteFooter } from "@/lib/loadLegacySiteChrome";

const REAL_ESTATE_TITLE = "Digital Marketing for London Real Estate Businesses";
const REAL_ESTATE_DESCRIPTION =
  "Real estate marketing agency in London for estate agents, letting agents and developers. Win more valuations and landlord leads.";

export const metadata: Metadata = {
  title: REAL_ESTATE_TITLE,
  description: REAL_ESTATE_DESCRIPTION,
  keywords: ["real estate marketing agency"],
  ...socialMeta({
    path: "/real-estate-marketing-agency",
    title: REAL_ESTATE_TITLE,
    description: REAL_ESTATE_DESCRIPTION,
  }),
};

const REAL_ESTATE_ROUTE_CSS = `
/* Hero background */
.hero.hero--healthcare.hero--real-estate .hero__bg-image {
  background-image: url("/assets/images/real-estate-marketing-agency-hero.webp");
  background-position: center;
}

@media (max-width: 991px) {
  .hero.hero--healthcare.hero--real-estate .hero__bg-image {
    background-position: center;
  }
}

body:has(#real-estate-hero-title) #real-estate-hero-form .hero-lead__title {
  font-size: 22px;
}

/* Businesses we help — 6-card grid */
#real-estate-businesses-we-help .industries__grid--healthcare-9 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

@media (max-width: 1100px) {
  #real-estate-businesses-we-help .industries__grid--healthcare-9 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  #real-estate-businesses-we-help .industries__grid--healthcare-9 {
    grid-template-columns: 1fr;
  }
}

/* Services include — panel alignment */
@media (min-width: 1081px) {
  body:has(#real-estate-hero-title) #real-estate-marketing-services-include .svc-body {
    align-items: start;
  }

  body:has(#real-estate-hero-title) #real-estate-marketing-services-include .svc-right {
    min-height: 0 !important;
  }
}

@media (max-width: 767px) {
  #real-estate-marketing-services-include.svc-sec {
    padding-left: 15px;
    padding-right: 15px;
    box-sizing: border-box;
  }
}

/* Why different — long title wraps */
#real-estate-why-different .seo-who-needs__title {
  white-space: normal;
  overflow-wrap: break-word;
  text-wrap: balance;
  max-width: 920px;
  margin-inline: auto;
}

/* Brand links */
#real-estate-marketing-services-include .svc-img-desc a.brand-link,
#faq-real-estate a.brand-link {
  color: var(--coral) !important;
  -webkit-text-fill-color: var(--coral) !important;
  font-weight: 600;
  text-decoration: none !important;
}

#real-estate-marketing-services-include .svc-img-desc a.brand-link:hover,
#faq-real-estate a.brand-link:hover {
  color: var(--coral-2) !important;
  -webkit-text-fill-color: var(--coral-2) !important;
  text-decoration: underline !important;
}

/* Process circle */
#real-estate-growth-framework.section.process-circle {
  padding-top: 0 !important;
}

#real-estate-growth-framework .proc-circle-wrap {
  justify-content: center;
  align-items: center;
}

#real-estate-growth-framework .proc-desc__text p {
  margin: 0 0 18px;
  font-size: 14.5px;
  color: var(--ink-3);
  line-height: 1.65;
}

#real-estate-growth-framework .proc-desc__text p:last-child {
  margin-bottom: 0;
}
`;

export default function RealEstateMarketingAgencyPage() {
  const html = loadLegacyPageWithSiteFooter("real-estate-marketing-agency.html");

  return (
    <>
      <BreadcrumbSchemaScript pageKey="realEstateMarketingAgency" />
      <style dangerouslySetInnerHTML={{ __html: REAL_ESTATE_ROUTE_CSS }} />
      <div
        className="site-legacy"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
      <Script src="/js/main.js?v=20261211a" strategy="lazyOnload" />
      <Script
        src="/js/real-estate-marketing-services-include.js"
        strategy="lazyOnload"
      />
      <Script
        src="/js/real-estate-growth-framework.js"
        strategy="afterInteractive"
      />
      <Script src="/js/hero-lead-form.js?v=20261211a" strategy="afterInteractive" />
    </>
  );
}
