/** Resolve a file in /public against the site base (works at a sub-path or root). */
const prefix = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
export const asset = (path: string) => `${prefix}${path.replace(/^\//, '')}`;
