import { useEffect } from 'react';
import { Shell, COMPANY } from '@/components/site';
import { usePageMeta, type RouteKey } from '@/lib/site';

// Support, Contact, Privacy Policy and Terms stay on lenouai.com, the LeNou
// Technologies site. These pages only send the browser there; the built .html
// files also carry a meta refresh, so they work without JavaScript.
function Moved({ route, title }: { route: RouteKey; title: string }) {
  usePageMeta(route);
  const target = COMPANY + route;
  useEffect(() => { window.location.replace(target + window.location.hash); }, [target]);
  return (
    <Shell>
      <section className="page-hero"><div className="wrap narrow">
        <p className="eyebrow">{title}</p>
        <h1 className="display-lg">This page is on lenouai.com.</h1>
        <div className="cta-row"><a href={target} className="btn btn-primary" data-testid="link-moved">Open {title}</a></div>
      </div></section>
    </Shell>
  );
}

export const SupportMoved = () => <Moved route="/support" title="Support" />;
export const ContactMoved = () => <Moved route="/contact" title="Contact" />;
export const PrivacyMoved = () => <Moved route="/privacy" title="Privacy Policy" />;
export const TermsMoved = () => <Moved route="/terms" title="Terms of Service" />;
