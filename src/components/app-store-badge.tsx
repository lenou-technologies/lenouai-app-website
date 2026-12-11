import { config } from '@/lib/site';

// "Download on the App Store" as a plain button (owner 11/12/2026). The badge picture was loaded from
// tools.applemarketingtools.com and showed as a broken image when that site did not answer, so the site
// now draws nothing it does not serve itself. Apple's badge may come back later only as a file in
// public/ (downloaded from Apple Marketing Tools, never redrawn or changed).
export function AppStoreBadge({ testId = 'link-app-store', light = false }: { testId?: string; light?: boolean }) {
  return (
    <a href={config.appStoreUrl} className={light ? 'btn app-store-btn app-store-btn-light' : 'btn btn-primary app-store-btn'} data-testid={testId}>
      Download on the App Store
    </a>
  );
}
