import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AxisLabel } from "@/components/axis-label";
import { Icon } from "@/components/symbol";

export const metadata = {
  title: "Page not found | pr-axis",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="home page-shell" id="top">
        <section className="chapter">
          <header className="chapter-title centered">
            <AxisLabel>404</AxisLabel>
            <h1 className="h1">
              Page not found<em>.</em>
            </h1>
            <p className="blurb mx-auto">
              This link may be out of date. Browse our current services or
              explore the CRM.
            </p>
            <nav
              className="actions justify-center flex-wrap mt-6"
              aria-label="Current pages"
            >
              <Link className="action primary" href="/services">
                Studio services <Icon name="right" size={17} />
              </Link>
              <Link className="action" href="/product">
                Explore the CRM
              </Link>
            </nav>
          </header>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
