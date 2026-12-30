import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import "./content/register-commercial-insights";
import App from "./App.tsx";
import RootErrorBoundary from "./components/RootErrorBoundary";
import "./index.css";


// The initial static HTML is deliberately available to crawlers and no-JS
// visitors. Helmet-async then owns the corresponding page-specific tags once
// its route component mounts. Keeping both can leave the first page's
// canonical and description behind during client-side navigation.
const reconcilePrerenderHead = () => {
  const selectors = [
    'link[rel="canonical"]',
    'link[rel="alternate"][hreflang]',
    'meta[name="description"]',
    'meta[property="og:url"]',
    'meta[property="og:title"]',
    'meta[property="og:description"]',
    'meta[name="twitter:title"]',
    'meta[name="twitter:description"]',
  ];
  for (const selector of selectors) {
    // Only remove the static copy when a managed runtime replacement exists.
    // Keep all robots/noindex directives, structured data, and site-wide tags.
    if (document.head.querySelector(`${selector}[data-rh="true"]`)) {
      document.head.querySelectorAll(`${selector}:not([data-rh])`)
        .forEach((node) => node.remove());
    }
  }
};

// Hide any lightweight static fallback once React has committed (pages without build-time React markup).
const ReactReady = () => {
  useEffect(() => {
    document.querySelectorAll('[data-seo-prerender="true"], [data-commercial-insights="true"]')
      .forEach((node) => node.setAttribute("hidden", ""));

    // Helmet updates may be deferred until the next animation frame or a
    // lazily loaded route mounts; observe only head children, never app data.
    const observer = new MutationObserver(reconcilePrerenderHead);
    observer.observe(document.head, { childList: true });
    reconcilePrerenderHead();
    return () => observer.disconnect();
  }, []);

  return null;
};

const container = document.getElementById("root")!;
const tree = (
  <HelmetProvider>
    <ReactReady />
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </HelmetProvider>
);

// The build emits the actual page HTML for crawlers and no-JS visitors.
// Browser and server rendering environments are not yet identical for all
// interactive widgets, especially the French home page. Hydrating this markup
// leads to React 418/422/425 errors and a full client-render fallback.
// Mount React normally rather than attempting unsafe hydration: createRoot
// replaces the initial content on commit, and never leaves duplicate H1s.
createRoot(container).render(tree);
