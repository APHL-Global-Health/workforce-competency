import { useTranslation } from "react-i18next";

import logoImage from "@/assets/OpenODRv2Logo.png";
import { cn } from "@/lib/utils";

/**
 * Product name with its logo: "Laboratory Competency", optionally with the tagline
 * "Workforce Competency Assessment Tool" underneath. Used on the website
 * header and the login form so both say which product you are in.
 */
export function BrandMark({ tagline, className }: { tagline?: boolean; className?: string }) {
  const { t } = useTranslation(["common", "landing"]);

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="flex items-center gap-2.5">
        {/* The logo file is a wide sprite: show only its left-hand mark, as the sidebar does. */}
        <div className="w-5.5 shrink-0 overflow-hidden">
          <img src={logoImage} alt="" className="logo h-6 object-cover object-left" />
        </div>
        <span className="font-semibold whitespace-nowrap">{t("common:app.name")}</span>
      </div>
      {tagline && <p className="mt-1 text-sm text-muted-foreground">{t("landing:brand.tagline")}</p>}
    </div>
  );
}
