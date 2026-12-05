import { createHash } from "node:crypto";
export function assetName(content: Buffer) {
  return createHash("sha256").update(content).digest("hex");
}
