export async function GET() {
  return new Response("google-site-verification: google7889fb50a38b4e37.html", {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
