import Beliefs from '@/components/beliefs';
import Hero2 from '@/components/hero2';
import Projects from '@/components/projects';

Home;
export default function Home() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <Hero2 />
      <Beliefs />
      <Projects />
    </div>
  );
}
