import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { setLanguage } from "../i18n";
import Navigation from "./Navigation";
import PeriodFilter, { type PeriodFilterState } from "./PeriodFilter";

describe("workspace controls", () => {
  it.each(["en", "pt", "pl"] as const)("keeps every main destination visible in %s", async lang => {
    await setLanguage(lang);
    const html = renderToStaticMarkup(<StaticRouter location="/expenses"><Navigation /></StaticRouter>);
    for (const path of ["/", "/expenses", "/income", "/bills", "/planned", "/history", "/settings"]) {
      expect(html).toContain(`href="${path}"`);
    }
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    expect(html).toMatch(/<a(?=[^>]*aria-current="page")[^>]*href="\/expenses"/);
    expect(html).not.toContain("home.");
  });

  it("labels each selector and keeps all-time available only on lists", () => {
    const state: PeriodFilterState = {
      mode: "all", month: 8, year: 2001, window: null,
      setMode: vi.fn(), setMonth: vi.fn(), setYear: vi.fn(),
    };
    const dashboard = renderToStaticMarkup(<PeriodFilter state={state} dashboard />);
    expect(dashboard.match(/<select[^>]*aria-label=/g)).toHaveLength(3);
    expect(dashboard).toContain('value="2001" selected');
    expect(dashboard).not.toContain('value="all"');
    expect(renderToStaticMarkup(<PeriodFilter state={state} />)).toContain('value="all" selected');
    expect(renderToStaticMarkup(<PeriodFilter state={{ ...state, mode: "annual" }} dashboard />)
      .match(/<select/g)).toHaveLength(2);
  });
});
