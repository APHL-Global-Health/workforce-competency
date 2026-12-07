import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Github } from "lucide-react";

import { ModeToggle } from "@/components/mode-toggle";
import { BrandMark } from "@/components/brand-mark";
import { publicPaths } from "./public-paths";

const GITHUB_URL = "https://github.com/APHL-Global-Health/workforce-competency";

/** Website header, laid out like OpenLDR's: brand on the left; Docs, Tool, GitHub and theme on the right. */
export function PublicHeader() {
  const { t } = useTranslation("landing");
  const navLink = "text-muted-foreground transition-colors hover:text-foreground";

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-15 max-w-[1160px] items-center gap-6 px-6">
        <Link to={publicPaths.home} aria-label={t("brand.name")}>
          {/* Phones: logo only, so the long name and the four menu items fit. */}
          <BrandMark nameClassName="hidden sm:inline" />
        </Link>

        <nav className="ml-auto flex items-center gap-5 text-sm whitespace-nowrap">
          <Link to={publicPaths.docs} className={navLink}>
            {t("nav.docs")}
          </Link>
          {/* /wca/ shows the login form when signed out and the app when signed in. */}
          <Link to={publicPaths.app} className={navLink}>
            {t("nav.tool")}
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={t("nav.github")}
            title={t("nav.github")}
            className={navLink}
          >
            <Github className="h-5 w-5" />
          </a>
          {/* Bare icon, like the links: undo the outline button's border and fills (dark: ones too). */}
          <ModeToggle className="mr-0 border-0 bg-transparent shadow-none text-muted-foreground hover:bg-transparent hover:text-foreground dark:border-0 dark:bg-transparent dark:hover:bg-transparent" />
        </nav>
      </div>
    </header>
  );
}
