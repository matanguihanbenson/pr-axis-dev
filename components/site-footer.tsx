import { StudioLogo } from "@/components/studio-logo";
import Link from "next/link";
import { navigation } from "@/lib/workspace";
import { Icon } from "./symbol";

export function SiteFooter() {
  return (
    <footer className="end">
      <section className="page-shell">
        <Link href="/" className="wordmark">
          <StudioLogo />
        </Link>
        <nav aria-label="Footer">
          {navigation.map(([id, label]) => (
            <a
              key={id}
              href={
                id === "product"
                  ? "/product"
                  : id === "services"
                    ? "/services"
                    : "/#faq"
              }
            >
              {label}
            </a>
          ))}
          <Link href="/resources">Resources</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link href="#top">
          Back to top <Icon name="up" size={15} />
        </Link>
        <p>
          © 2026 pr-axis. We use Microsoft Clarity to see how this site is used.{" "}
          <a href="/privacy">Privacy</a>
        </p>
      </section>
    </footer>
  );
}
