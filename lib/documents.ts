export const REPOSITORY_URL = "https://github.com/Sintrop/regeneration-credit";
export const ISSUES_URL = `${REPOSITORY_URL}/issues`;
export const AUDIT_URL = `${REPOSITORY_URL}/blob/main/audit/NM_0612_REGENERATION_CREDIT_FINAL.pdf`;

/** Current whitepaper. */
export function whitepaperUrl(locale: string): string {
  return locale === "pt"
    ? "/assets/whitepaper/credito-de-regeneracao-whitepaper-v2.pdf"
    : "/assets/whitepaper/regeneration-credit-whitepaper-v2.pdf";
}

/** Original whitepaper, kept at its first URL so existing references still open it. */
export function whitepaperV1Url(locale: string): string {
  return locale === "pt"
    ? "/assets/credito-de-regeneracao.pdf"
    : "/assets/regeneration-credit.pdf";
}

/** Report on what changed in the v2 and how the v1 history was preserved. */
export function v2ReportUrl(locale: string): string {
  return locale === "pt"
    ? "/assets/reports/credito-de-regeneracao-v2-relatorio.pdf"
    : "/assets/reports/regeneration-credit-v2-report.pdf";
}
