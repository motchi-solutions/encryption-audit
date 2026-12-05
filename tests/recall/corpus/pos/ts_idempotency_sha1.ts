import { createHash } from "node:crypto";
// UUID v5 style id so a retried request is recognised
export function idempotencyKey(value: string) {
  return createHash("sha1").update(`app/${value}`).digest("hex").slice(0, 32);
}
