// Build-time renderer used by scripts/prerender.mjs. Never shipped to the browser.
import { StrictMode } from 'react';
// The Node build of react-dom/server in React 18 lacks renderToReadableStream; the browser build
// runs fine on Node 18+ (web streams are global) and waits for lazy routes via `allReady`.
import { renderToReadableStream } from 'react-dom/server.browser';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { routeMeta, notFoundMeta, siteUrl, siteName, jobTitle, ogImagePath, structuredData } from './data/seo';
export { posts } from './data/blog';
export { buildRss } from './data/rss';

export async function render(url: string): Promise<string> {
  let error: unknown;
  const stream = await renderToReadableStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { onError: (e) => { error = e; } },
  );
  await stream.allReady;
  const html = await new Response(stream).text();
  if (error) throw error;
  return html;
}
