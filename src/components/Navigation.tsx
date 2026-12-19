import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Navigation() {
  const { t } = useTranslation();
  const primary = [
    ["/", t("home.overview"), "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"],
    ["/expenses", t("home.links.expenses"), "M20 8H5a2 2 0 0 1 0-4h13v4 M3 6v12a2 2 0 0 0 2 2h15V8 M20 12h-5v4h5"],
    ["/income", t("home.links.income"), "M19 4 5 18 M5 7v11h11 M4 22h16"],
    ["/bills", t("home.links.bills"), "M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2z M9 10h6 M9 14h4"],
  ];
  const secondary = [
    ["/planned", t("home.links.planned"), "M3 5h18v16H3z M7 3v4 M17 3v4 M3 10h18 M9 15l2 2 4-4"],
    ["/history", t("home.history"), "M3 5v5h5 M3 10a9 9 0 1 1 1 7 M12 7v5l4 2"],
    ["/settings", t("home.settings"), "M3 7h3m6 0h9M3 17h9m6 0h3 M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M18 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0"],
  ];
  const link = ([to, label, path]: string[]) => (
    <NavLink key={to} to={to} end aria-label={label}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={path} />
      </svg>
      <span>{label}</span>
    </NavLink>
  );

  return (
    <nav className="workspace-nav" aria-label={t("home.brand")}>
      <div className="brand"><img src="/favicon.svg" width="32" height="32" alt="" />{t("home.brand")}</div>
      <div className="primary-links">{primary.map(link)}</div>
      <div className="secondary-links">{secondary.map(link)}</div>
    </nav>
  );
}
