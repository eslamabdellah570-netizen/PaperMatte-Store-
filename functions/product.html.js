export async function onRequest(context) {
  const incoming = new URL(context.request.url);
  const id = incoming.searchParams.get("id");

  if (!id || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return Response.redirect("https://papermattestore.com/", 301);
  }

  const canonical = new URL("https://papermattestore.com/product");
  canonical.searchParams.set("id", id);

  return Response.redirect(canonical.toString(), 301);
}
