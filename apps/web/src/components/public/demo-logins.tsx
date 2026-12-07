import { useTranslation } from "react-i18next";

// Demo logins for the public demo deployment (labworkforce.online), shown in plain text under the
// login form (at /wca/ when signed out). They are only rendered on that host, so every other install keeps a normal login page.
// Remove after the ASLM demo (plans/2026-12-07-landing-upstream-pr.md).

const DEMO_HOSTS = ["labworkforce.online", "www.labworkforce.online"];

export const DEMO_LOGINS = [
  { role: "admin", username: "admin", password: "TestAdmin123!" },
  { role: "staff", username: "staff", password: "LabDemo2026" },
  { role: "monitor", username: "monitor", password: "LabDemo2026" },
] as const;

export function isDemoHost(hostname: string): boolean {
  return DEMO_HOSTS.includes(hostname.toLowerCase());
}

export function DemoLogins() {
  const { t } = useTranslation("landing");
  if (!isDemoHost(window.location.hostname)) return null;

  return (
    <section aria-labelledby="demo-logins-title" className="rounded-lg border border-border bg-muted/40 p-4 text-sm">
      <h2 id="demo-logins-title" className="font-semibold">{t("demo.title")}</h2>
      <p className="mt-1 text-xs text-muted-foreground">{t("demo.body")}</p>
      <dl className="mt-3 grid gap-2.5">
        {DEMO_LOGINS.map((l) => (
          <div key={l.username}>
            <dt className="text-xs text-muted-foreground">{t(`demo.roles.${l.role}`)}</dt>
            <dd className="font-mono">
              {l.username} / {l.password}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
