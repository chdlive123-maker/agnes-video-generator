// Cloudflare Pages Function: proxy /api/* to the Railway backend.
const BACKEND = "https://agnes-video-generator-production.up.railway.app";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const target = BACKEND + url.pathname + url.search;
  const headers = new Headers(context.request.headers);
  headers.set("Origin", "https://agnes-video-generator.pages.dev");
  headers.delete("host");
  const init = { method: context.request.method, headers, redirect: "manual" };
  if (!["GET", "HEAD"].includes(context.request.method)) {
    init.body = context.request.body;
  }
  return fetch(target, init);
}
