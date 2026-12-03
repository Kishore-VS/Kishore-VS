import fs from "node:fs";
import path from "node:path";

/**
 * Checks on the server whether a public asset path (e.g. "/images/profile/portrait.jpg")
 * actually exists on disk under `public/`, or is an external https URL.
 */
export function publicAssetExists(assetPath?: string): boolean {
  if (!assetPath) {
    return false;
  }

  if (assetPath.startsWith("https://")) {
    return true;
  }

  if (!assetPath.startsWith("/")) {
    return false;
  }

  const normalized = path.normalize(assetPath).replace(/^(\.\.(\/|\\|$))+/, "");
  const relative = normalized.replace(/^[/\\]+/, "");
  const fullPath = path.join(process.cwd(), "public", relative);

  try {
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

export function buildMediaAvailabilityMap(
  paths: Array<string | undefined>
): Record<string, boolean> {
  const map: Record<string, boolean> = {};
  for (const assetPath of paths) {
    if (assetPath && !(assetPath in map)) {
      map[assetPath] = publicAssetExists(assetPath);
    }
  }
  return map;
}
