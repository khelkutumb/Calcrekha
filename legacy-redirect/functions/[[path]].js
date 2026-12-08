export function onRequest({ request }) {
  const target = new URL(request.url);
  const pathname = target.pathname;

  // Match the canonical trailing-slash URLs used by Calcrekha.
  if (pathname !== "/" && !pathname.endsWith("/") && !/\.[^/]+$/.test(pathname)) {
    target.pathname = pathname + "/";
  }

  target.protocol = "https:";
  target.hostname = "calcrekha.pages.dev";

  return Response.redirect(target.toString(), 301);
}
