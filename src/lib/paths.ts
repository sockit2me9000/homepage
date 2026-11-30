/** Prefix a root-relative path with the deploy base. External URLs are unchanged. */
export function withBase(path: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path)) {
    return path;
  }

  const suffix = path.replace(/^\//, '');
  return `${import.meta.env.BASE_URL}${suffix}`;
}
