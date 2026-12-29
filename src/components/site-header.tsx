import Link from "next/link";
import { site } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between py-6">
      <Link href="/" className="font-medium">
        {site.name}
      </Link>
      <nav aria-label="Main">
        <ul className="flex gap-6">
          <li>
            <Link href="/#work">Work</Link>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
          <li className="flex items-center">
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
