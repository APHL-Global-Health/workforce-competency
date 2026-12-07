import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { UserAuthForm } from "./user-auth-form";
import { Squares } from "@/components/squares-background";
import { useMultiNamespaceTranslation } from "@/i18n/hooks";
// import { LanguageSwitcher } from "@/components/language-switcher";
import { publicPaths } from "@/components/public/public-paths";
import { DemoLogins } from "@/components/public/demo-logins";
import { BrandMark } from "@/components/brand-mark";

export function UserAuthPage() {
  const { t } = useMultiNamespaceTranslation(["common", "app", "landing"]);

  return (
    <div className="container min-h-[calc(100vh)] max-h-[calc(100vh)] relative w-full h-full flex-col justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative hidden h-full justify-center items-center flex-col bg-muted overflow-hidden p-10 border-r lg:flex">
        <div className="absolute w-full h-full  top-0 left-0  bg-white">
          <Squares
            direction="diagonal"
            speed={0.5}
            squareSize={40}
            borderColor="#333"
            hoverFillColor="#222"
          />
        </div>
      </div>
      <div className="items-center justify-center flex min-h-screen h-full w-full max-w-lg mx-auto flex-col space-y-6 sm:px-8">
        <div className="lg:p-8 flex flex-1 mx-auto w-full flex-col justify-center space-y-6 sm:w-87.5">
          {/* Says which product you are signing in to (name + what it is). */}
          <BrandMark tagline className="text-center text-lg" />
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              {t("app:authentication.welcome")}
            </h1>
          </div>
          <UserAuthForm />
          <DemoLogins />
          {/* Quiet way back to the public website, centred in the form column. */}
          <Link
            to={publicPaths.home}
            className="mx-auto inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t("landing:backToWebsite")}
          </Link>
        </div>
        {/* Language switcher hidden while the app is English-only (see src/i18n/config.ts).
        <div className="flex min-h-13 max-h-13 w-full items-center justify-center px-2 py-2">
          <LanguageSwitcher />
        </div> */}
      </div>
    </div>
  );
}
