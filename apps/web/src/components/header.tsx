import Link from 'next/link';

import { ModeToggle } from './mode-toggle';

export default function Header() {
  const links = [{ to: '/', label: 'Home' }];

  return (
    <div>
      <div className="container mx-auto max-w-4xl px-4">
        <div className="flex flex-row items-center justify-between py-1">
          <nav className="flex gap-4 text-lg">
            {links.map(({ to, label }) => {
              return (
                <Link href={to} key={to}>
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <ModeToggle />
          </div>
        </div>
      </div>
      <hr />
    </div>
  );
}
