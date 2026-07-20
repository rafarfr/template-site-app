interface NavItem {
  label: string;
  href: string;
}

interface HeaderProps {
  siteName: string;
  navItems?: NavItem[];
}

export default function Header({ siteName, navItems = [] }: HeaderProps) {
  return (
    <header className="border-b border-neutral-200">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="/"
          className="font-[var(--font-display)] text-lg font-semibold text-brand-900"
        >
          {siteName}
        </a>
        {navItems.length > 0 && (
          <nav className="hidden gap-6 text-sm md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-neutral-600 hover:text-brand-500"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
