import { ModeToggle } from './mode-toggle';

export default function Hero() {
  return (
    <section className="relative grid items-center gap-6 rounded-lg border p-6 sm:grid-cols-[96px_1fr]">
      <picture>
        <img
          alt="Headshot of Kevin Moechel"
          className="row-span-2 aspect-square h-24 w-24 rounded-full border object-cover"
          height={96}
          loading="eager"
          src="https://placehold.co/192x192?text=Kevin"
          width={96}
        />
      </picture>
      <div>
        <h1 className="font-semibold text-2xl">Kevin Moechel</h1>
        <p className="text-muted-foreground">Engineer • Builder • Founder</p>
      </div>
      <div className="flex items-center gap-3 pr-10">
        <span className="sr-only">Theme</span>
        <div className="absolute top-4 right-4">
          <ModeToggle variant="outline" />
        </div>
        <a
          className="underline-offset-4 hover:underline"
          href="https://www.linkedin.com/in/kevin-moechel/"
          rel="noreferrer noopener"
          target="_blank"
        >
          LinkedIn
        </a>
        <a className="underline-offset-4 hover:underline" href="#projects">
          Projects
        </a>
        <a className="underline-offset-4 hover:underline" href="#beliefs">
          Beliefs
        </a>
        <span className="ms-auto" />
        <span className="grow" />
      </div>
    </section>
  );
}
