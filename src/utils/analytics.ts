/**
 * DataInsight Pro analytics hook — OFF by default.
 *
 * Nothing is sent anywhere unless VITE_ANALYTICS_ENDPOINT is set at build time
 * to an endpoint the site owner controls (e.g. a Plausible/Umami/self-hosted
 * collector). Even then, only the event name and coarse, non-identifying
 * properties (format / export type / tool name) are sent — never dataset
 * contents, column names, row values, file names, or row/column counts.
 *
 * Before enabling it, update the Privacy Policy (it currently states that no
 * third-party analytics run) and confirm consent requirements for the chosen
 * provider. See docs/SEO_STRATEGY.md "Measurement".
 */

export type AnalyticsEvent =
  | 'landing_page_view'
  | 'analyze_data_clicked'
  | 'csv_uploaded'
  | 'excel_uploaded'
  | 'json_uploaded'
  | 'analysis_completed'
  | 'tool_page_viewed'
  | 'export_clicked'
  | 'pdf_generated';

interface EventProperties {
  format?: string;
  rowCount?: number;
  columnCount?: number;
  toolName?: string;
  exportType?: string;
  [key: string]: unknown;
}

const ENDPOINT = (import.meta.env.VITE_ANALYTICS_ENDPOINT as string | undefined)?.trim();

export function trackEvent(event: AnalyticsEvent, properties?: EventProperties): void {
  if (import.meta.env.DEV) {
    console.log(`[Analytics Event] ${event}`, properties || {});
  }
  if (!ENDPOINT || typeof navigator === 'undefined') return;

  const safe: Record<string, string> = { event, path: window.location.pathname };
  if (properties?.format) safe.format = String(properties.format);
  if (properties?.toolName) safe.toolName = String(properties.toolName);
  if (properties?.exportType) safe.exportType = String(properties.exportType);

  try {
    const body = JSON.stringify(safe);
    if (navigator.sendBeacon) {
      navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'application/json' }));
    } else {
      void fetch(ENDPOINT, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'application/json' } });
    }
  } catch {
    /* analytics must never break the product */
  }
}
