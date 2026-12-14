import { AxisLabel } from "./axis-label";
import Link from "next/link";

import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="demo-page">{children}</main>
      <SiteFooter />
    </>
  );
}

export function DemoHead({ name, who }: { name: string; who: string }) {
  return (
    <header className="demo-page__head">
      <Link className="demo-page__back" href="/#services">
        Studio services
      </Link>
      <AxisLabel>Package demo</AxisLabel>
      <h1 className="h1">{name}</h1>
      <p className="p p--large">{who}</p>
    </header>
  );
}
