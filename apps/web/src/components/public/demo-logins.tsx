import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { api } from "@/lib/api";

// Demo logins shown under the login form. They come from the API
// (GET /auth/demo-logins), which lists them only when the server is set up for
// a demo: DEMO_ADMIN_USERNAME/DEMO_ADMIN_PASSWORD for the shared admin, and
// DEMO_DATA=seed for the staff and monitor logins. Every other install gets
// an empty list and a normal login page.

export interface DemoLogin {
  role: string;
  username: string;
  password: string;
}

/** The logins from the API response, ignoring anything malformed. */
export function toDemoLogins(data: unknown): DemoLogin[] {
  const list = (data as { logins?: unknown } | null)?.logins;
  if (!Array.isArray(list)) return [];
  return list.filter(
    (l): l is DemoLogin =>
      !!l && typeof l.role === "string" && typeof l.username === "string" && typeof l.password === "string",
  );
}

export function DemoLogins() {
  const { t } = useTranslation("landing");
  const { data: logins = [] } = useQuery({
    queryKey: ["demo-logins"],
    queryFn: async () => toDemoLogins((await api.get<unknown>("/auth/demo-logins")).data),
    staleTime: Infinity,
  });
  if (logins.length === 0) return null;

  return (
    <section aria-labelledby="demo-logins-title" className="rounded-lg border border-border bg-muted/40 p-4 text-sm">
      <h2 id="demo-logins-title" className="font-semibold">{t("demo.title")}</h2>
      <p className="mt-1 text-xs text-muted-foreground">{t("demo.body")}</p>
      <dl className="mt-3 grid gap-2.5">
        {logins.map((l) => (
          <div key={l.username}>
            <dt className="text-xs text-muted-foreground">
              {t(`demo.roles.${l.role}`, { defaultValue: l.role })}
            </dt>
            <dd className="font-mono">
              {l.username} / {l.password}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
