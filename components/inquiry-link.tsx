import Link from "next/link";
import { Icon } from "./symbol";

export function PilotLink({ primary = false }: { primary?: boolean }) {
  return (
    <Link
      href="/?interest=pilot#contact"
      className={primary ? "action primary" : "text-link"}
    >
      Ask about the pilot <Icon name="up" size={17} />
    </Link>
  );
}
