import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { useAuthStore } from "@/store/auth";
import { publicPaths } from "./public-paths";

export function PublicHeader() {
  const { t } = useTranslation("landing");
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const navLink = "text-muted-foreground transition-colors hover:text-foreground";

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-15 max-w-[1160px] items-center gap-6 px-6">
        <Link to={publicPaths.home} className="flex items-center gap-2.5 font-semibold whitespace-nowrap">
          <span className="grid h-7 w-[34px] place-items-center rounded-[7px] bg-primary text-[11px] tracking-wide text-primary-foreground">
            {t("brand.short")}
          </span>
          <span className="hidden xl:inline">{t("brand.name")}</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-4 text-sm whitespace-nowrap">
          <Link to={{ pathname: publicPaths.home, hash: "#overview" }} className={navLink}>
            {t("nav.overview")}
          </Link>
          <Link to={{ pathname: publicPaths.home, hash: "#capabilities" }} className={navLink}>
            {t("nav.capabilities")}
          </Link>
          <Link to={publicPaths.docs} className={navLink}>
            {t("nav.docs")}
          </Link>
        </nav>

        {/* Theme toggle sits first in the right-hand group so it keeps its place at every width. */}
        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />
          <Button asChild size="sm">
            {/* Signed in: straight into the app at /wca/. Signed out: the login page. */}
            {isAuthenticated ? (
              <Link to={publicPaths.app}>{t("openApp")}</Link>
            ) : (
              <Link to={publicPaths.login}>{t("access")}</Link>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
