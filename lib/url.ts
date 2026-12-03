export function withBasePath(assetPath: string): string {
  if (!assetPath || assetPath.startsWith("http://") || assetPath.startsWith("https://")) {
    return assetPath;
  }
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";
  if (!basePath || assetPath.startsWith(`${basePath}/`)) {
    return assetPath;
  }
  return `${basePath}${assetPath.startsWith("/") ? assetPath : `/${assetPath}`}`;
}
