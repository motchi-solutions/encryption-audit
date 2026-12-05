import { createHash } from "node:crypto";
// keys for the contact rate limit, one per ip or email
function redisKey(kind: string, id: string) {
  const hash = createHash("sha256").update(id).digest("hex").slice(0, 32);
  return `app:contact:${kind}:${hash}`;
}
