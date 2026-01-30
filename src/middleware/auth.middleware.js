export default async function requireAuth(request, reply) {
  const apiKey = request.headers["x-api-key"];
  const expected = process.env.API_KEY || "secret";
  if (apiKey && apiKey === expected) return;

  try {
    const payload = await request.jwtVerify();
    request.user = payload;
  } catch (err) {
    reply.code(401).send({ error: "Unauthorized" });
  }
}
