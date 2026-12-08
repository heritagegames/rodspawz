import Link from "next/link";
import { nav, site } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <p className="footer__sign">{site.signoff}</p>
            <p className="footer__small" style={{ marginTop: 12 }}>
              Rodney, 1988&ndash;2001 &middot; Director of Inspiration
            </p>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="footer__small">
            <p>
              Rod&rsquo;s Pawz
              <br />
              {site.town}
              <br />
              Baking since {site.founded}
            </p>
            {site.email ? (
              <p>
                <a href={`mailto:${site.email}`}>Say hello</a>
              </p>
            ) : null}
          </div>
        </div>
        <p className="footer__copy">
          &copy; {new Date().getFullYear()} Rod&rsquo;s Pawz. Shared for the love of dogs. Treats are treats, not a
          substitute for a balanced diet or your vet&rsquo;s advice.
        </p>
      </div>
    </footer>
  );
}
