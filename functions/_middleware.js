export async function onRequest(context) {
  const url = new URL(context.request.url);

  // Keep the custom domain as the single public URL for the storefront.
  if (url.hostname === "papermatte-store.pages.dev") {
    url.hostname = "papermattestore.com";
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
