import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import i18n, { setLanguage } from "../i18n";
import { SignIn } from "../auth/AuthGate";
import SettingsPage from "./SettingsPage";

vi.mock("../db/supabase", () => ({ supabase: {} }));
vi.mock("../db/live", () => ({
  useHousehold: () => ({ kind: "couple", memberCount: 2 }),
  useLiveQuery: () => ({ p1Name: "A", p2Name: "B" }),
}));

it.each(["en", "pt", "pl"] as const)("keeps login and installation help together in %s", async lang => {
  await setLanguage(lang);
  const html = renderToStaticMarkup(<SignIn />);
  expect(html).toContain(i18n.t("auth.signIn.google"));
  expect(html).toContain('type="email"');
  expect(html).toContain(i18n.t("auth.signIn.emailLink"));
  expect(html).toMatch(/<details.*<summary.*Safari.*Chrome/s);
  expect(html).not.toContain("auth.signIn.");
});

it("keeps all settings mounted and shows one section at a time", async () => {
  await setLanguage("en");
  const html = renderToStaticMarkup(<SettingsPage />);
  for (const id of ["preferences", "household", "categories", "data"]) {
    expect(html).toContain(`aria-controls="settings-${id}"`);
    expect(html).toContain(`id="settings-${id}"`);
  }
  expect(html.match(/<section[^>]* hidden/g)).toHaveLength(3);
  for (const key of ["language", "currency", "account", "settlement", "backup", "dismantle"] as const) {
    expect(html).toContain(i18n.t(`settings.${key}.title`));
  }
  expect(html).toContain(i18n.t("settings.lists.planned"));
});
