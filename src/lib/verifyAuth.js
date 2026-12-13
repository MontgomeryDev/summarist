import "server-only";

import { adminAuth } from "@/lib/firebaseAdmin";

export async function verifyAuth(request) {
  const authorization =
    request.headers.get("authorization");

  if (!authorization?.startsWith("Bearer ")) {
    throw new Error("Unauthorized");
  }

  const token = authorization.slice(7);

  const decodedToken =
    await adminAuth.verifyIdToken(token);

  return decodedToken;
}