import { config } from '@/lib/site';

// Apple's official "Download on the App Store" badge, served by Apple Marketing Tools (Apple asks that the
// badge artwork is never redrawn or altered). Without images, the link text still reads correctly.
export function AppStoreBadge({ testId = 'link-app-store', light = false }: { testId?: string; light?: boolean }) {
  return (
    <a href={config.appStoreUrl} className="app-store-badge" data-testid={testId}>
      <img
        src={`https://tools.applemarketingtools.com/api/badges/download-on-the-app-store/${light ? 'white' : 'black'}/en-us?size=250x83`}
        alt="Download on the App Store"
        width={150}
        height={50}
        loading="lazy"
      />
    </a>
  );
}
