/** True when `href` is the internal page currently open. Hash links are never current. */
export function isCurrentPage(pathname: string, href: string) {
  const path = href.split("#")[0];
  if (!path || path === "/") return false;
  return pathname === path || pathname.startsWith(`${path}/`);
}
