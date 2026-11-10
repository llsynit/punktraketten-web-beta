// Keep stored asset paths independent of where the app is hosted.
export function appAssetPath(path: string): string {
  return path.startsWith('/assets/')
    ? new URL(path.slice(1), document.baseURI).pathname
    : path;
}
