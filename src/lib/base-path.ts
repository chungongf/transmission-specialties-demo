export const BASE_PATH = "/transmission-specialties-demo";

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") {
    return `${BASE_PATH}/`;
  }
  return `${BASE_PATH}${normalized}`;
}
