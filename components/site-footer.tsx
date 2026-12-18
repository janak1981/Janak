import Link from "next/link";
import type { PortfolioSettings } from "@/lib/content";

export function SiteFooter({ settings, heading }: { settings: PortfolioSettings; heading: string }) {
  const links = settings.social.filter((item) => item.label && item.href);
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        <h2>{heading}</h2>
        {settings.availability && <p className="site-footer-note">{settings.availability}</p>}
        <a className="site-footer-email" href={`mailto:${settings.email}`}>{settings.email}</a>
        {links.length > 0 && (
          <ul className="site-footer-links">
            {links.map((item) => (
              <li key={item.href}><a href={item.href} target="_blank" rel="noreferrer">{item.label}</a></li>
            ))}
          </ul>
        )}
        <div className="site-footer-base">
          <span>{settings.location}</span>
          <Link href="/admin">Admin</Link>
          <span>© {new Date().getFullYear()} {settings.name}</span>
        </div>
      </div>
    </footer>
  );
}
