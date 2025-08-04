import { Mail, MapPin } from 'lucide-react';
import Image from 'next/image';
import { ModeToggle } from '@/components/mode-toggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Icons } from '@/components/ui/icons';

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
  {
    href: 'https://github.com/kevin-moechel',
    icon: Icons.gitHub,
    label: 'GitHub',
  },
];

export default function Hero2() {
  return (
    <section id="hero">
      <Card>
        <CardContent className="flex w-full flex-col gap-6 p-4 text-center sm:p-6 lg:gap-8 lg:p-8 lg:text-left">
          {/* Status Badge */}
          <div className="flex w-full items-center justify-center gap-2 lg:justify-start">
            <div className="h-3 w-3 animate-pulse rounded-full bg-green-500" />
            <Badge
              className="bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300"
              variant="secondary"
            >
              Available for Leadership Roles
            </Badge>
          </div>

          {/* Main Heading */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row">
            <div className="space-y-4 text-center lg:text-left">
              <h1 className="font-bold text-4xl leading-tight lg:text-5xl">
                Building Engineering
                <span className="block text-primary">
                  Organizations That Deliver
                </span>
              </h1>
              <p className="mx-auto max-w-[60ch] text-xl leading-relaxed">
                Head of Engineering with 12+ years of experience transforming
                technical teams into high-performing organizations. I specialize
                in scaling engineering culture, processes, and people.
              </p>
            </div>
            <div className="relative flex flex-col items-center">
              <Image
                alt="Headshot of Kevin Moechel"
                className="aspect-square h-64 w-64 rounded-full border object-cover"
                height={256}
                loading="eager"
                src="/kevin-headshot.webp"
                width={256}
              />
              <div className="-bottom-2 -translate-x-1/2 absolute left-1/2 transform">
                <Badge className="text-sm">
                  Engineer • Leader • Obviously not a designer
                </Badge>
              </div>
            </div>
          </div>

          {/* Key Expertise */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm uppercase tracking-wide">
              Core Expertise
            </h3>
            <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {[
                'Engineering Leadership',
                'Technical Strategy',
                'Culture Building',
                'Product Development',
                'Agile Transformation',
              ].map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div>
            <Button asChild size="lg">
              <a href="mailto:kevin@moechel.com">
                <Mail className="mr-2 h-4 w-4" />
                Send me an e-mail
              </a>
            </Button>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap items-center justify-center gap-6 border-t pt-4 lg:justify-start">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">Linz, Austria</span>
            </div>
            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <Button
                  className="h-8 w-8 fill-foreground p-0 hover:text-foreground"
                  key={link.label}
                  size="sm"
                  variant="ghost"
                >
                  <link.icon className="h-4 w-4" />
                </Button>
              ))}
              <ModeToggle
                className="hover:bg-accent hover:text-foreground dark:hover:bg-accent/50"
                variant="outline"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
