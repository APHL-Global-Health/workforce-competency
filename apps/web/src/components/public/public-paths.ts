// Paths used by the public website (landing page, docs, login). They follow
// VITE_BASE_URL through siteBase, so links work under a subpath. The app
// itself lives under appBase (/wca/).

import { appBase, siteBase } from "@/lib/paths";

export const publicPaths = {
  home: siteBase,
  docs: `${siteBase}docs`,
  developers: `${siteBase}docs?section=developers`,
  login: `${siteBase}login`,
  app: appBase,
  // Not under /docs/: nginx's `try_files $uri/` would match a docs/ folder on a /docs refresh.
  overviewPdf: `${siteBase}files/wca-overview.pdf`,
  asset: (file: string) => `${siteBase}landing/${file}`,
};
