import { createHash } from "node:crypto";
export function limitKey(request: Request) {
  const clientIp = request.headers.get("x-forwarded-for")?.split(",")[0];
  const rateIdentifier = clientIp ?? "unknown";
  return createHash("sha256").update(rateIdentifier).digest("hex");
}
