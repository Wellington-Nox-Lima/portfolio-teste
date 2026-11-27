import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

// Adapted from Creatlydev's MIT-licensed Uiverse button; see THIRD-PARTY-NOTICES.md.
export function UiverseLink({ href, children, direction = "diagonal", light = false }: {
  href: string;
  children: ReactNode;
  direction?: "down" | "diagonal";
  light?: boolean;
}) {
  const Icon = direction === "down" ? ArrowDown : ArrowUpRight;
  return (
    <a className={`button uiverse-link${light ? " button-light" : ""}`} href={href}>
      <span>{children}</span>
      <span className={`uiverse-link-icon uiverse-link-icon--${direction}`} aria-hidden="true">
        <Icon className="uiverse-arrow uiverse-arrow--first" size={15} />
        <Icon className="uiverse-arrow uiverse-arrow--second" size={15} />
      </span>
    </a>
  );
}
