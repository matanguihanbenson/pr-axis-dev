import { StudioLogo } from "@/components/studio-logo";
import Link from "next/link";
import { navigation } from "@/lib/workspace";
import { Icon } from "./symbol";

export function SiteFooter() {
  return (
    <footer className="end">
      <section className="page-shell">
        <a href="https://pr-axisdev.com/" className="wordmark">
          <StudioLogo />
        </a>
        <nav aria-label="Footer">
          {navigation.map(([id, label]) => (
            <a key={id} href={"/#" + id}>
              {label}
            </a>
          ))}
        </nav>
        <Link href="/#top">
          Back to top <Icon name="up" size={15} />
        </Link>
        <p>
          © 2026 pr-axis dev. We use Microsoft Clarity to see how this site is
          used. <a href="/privacy">Privacy</a>
        </p>
      </section>
    </footer>
  );
}
