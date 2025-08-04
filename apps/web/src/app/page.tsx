import Beliefs from '@/components/beliefs';
import Hero from '@/components/hero';
import Projects from '@/components/projects';

export default function Home() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Hero />
      <Projects />
      <Beliefs />
    </div>
  );
}
