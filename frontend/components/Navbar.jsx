"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icons";

const LINKS = [
  { href: "/checker", label: "Food Checker", icon: "search" },
  { href: "/label", label: "Label Checker", icon: "tag" },
  { href: "/pantry", label: "Pantry Audit", icon: "box" },
  { href: "/meals", label: "Tiffin Planner", icon: "lunch" },
  { href: "/learn", label: "Learn", icon: "book" },
  { href: "/quiz", label: "Quiz", icon: "quiz" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="masthead">
      <div className="masthead-inner">
        <Link href="/" className="brand">
          <Icon name="leaf" size={24} /> NutriParent<span className="brand-dot">.</span>
        </Link>
        <span className="brand-sub">For parents of school children</span>
        <nav className="nav-links" aria-label="Main navigation">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""} aria-current={pathname === l.href ? "page" : undefined}>
              <Icon name={l.icon} size={15} /> {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
