import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { ModeToggle } from './mode-toggle';
import { Icons } from './ui/icons';

const socialLinks = [
  {
    href: 'https://x.com/kevinmoechel',
    icon: Icons.twitter,
    label: 'Twitter',
  },
  {
    href: 'https://www.linkedin.com/in/kevin-moechel/',
    icon: Icons.linkedin,
    label: 'LinkedIn',
  },
];

export default function Hero() {
  return (
    <section id="hero">
      <Card>
        {/* Subtle animated background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 via-transparent to-indigo-100/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:from-blue-900/20 dark:via-transparent dark:to-indigo-900/20" />
        <CardHeader className="flex flex-row items-start justify-between">
          <div className="flex items-center gap-6">
            <picture>
              <Image
                alt="Headshot of Kevin Moechel"
                className="aspect-square h-24 w-24 rounded-full border object-cover"
                height={96}
                loading="eager"
                src="/kevin-headshot.webp"
                width={96}
              />
            </picture>
            <div>
              <h1 className="font-semibold text-2xl">Kevin Moechel</h1>
              <p className="text-muted-foreground">
                Engineer • Leader • Obviously not a designer
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {socialLinks.map((link) => (
              <Button asChild key={link.href} size="icon" variant="ghost">
                <Link aria-label={link.label} href={link.href}>
                  <link.icon className="h-4 w-4 fill-foreground" />
                </Link>
              </Button>
            ))}
            <ModeToggle variant="outline" />
          </div>
        </CardHeader>
      </Card>
    </section>
  );
}
