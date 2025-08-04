import { Compass } from 'lucide-react';
import { AnimatedCard } from '@/components/animated-card';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionHeading } from '@/components/ui/section-heading';

const beliefs = [
  {
    id: 'avoid-formal-process',
    title: 'Avoid formal process',
    description:
      "The only valid reason to introduce a process is a growing org. Every other process's purpose is to hide a real problem which is more difficult to solve.",
  },
  {
    id: 'favor-local-decision-making',
    title: 'Favor local decision-making',
    description:
      'Optimize your processes, architecture and hires to allow for local decision-making. ',
  },
  {
    id: 'decrease-time-to-production',
    title: 'Decrease time to production',
    description:
      'The time required to get a change to production is the most reliable leading indicator for the health of your engineering org.',
  },
  {
    id: 'put-engineers-in-front-of-customers',
    title: 'Put engineers in front of customers',
    description:
      'The level of interaction between Engineers and customers directly correlates with the level of innovation you deliver.',
  },
  {
    id: 'developer-experienec-matters',
    title: 'Developer experience matters',
    description:
      "There's a strong correlation between Developer Experience and User Experience. Taking care of your engineers is taking care of your users.",
  },
  {
    id: 'architecuter-is-code',
    title: 'Architecture is code',
    description:
      'Architecture is validated through real code, not in a group conversation on a whiteboard.',
  },
];

export default function Beliefs() {
  return (
    <section className="space-y-6 pt-30" id="beliefs">
      {/* Text */}
      <SectionHeading
        description="Core beliefs that guide how I approach engineering leadership and team building."
        icon={Compass}
        label="Leadership Philosophy"
        title="Principles to build a great software organization"
      />
      {/* Belief Cards */}
      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
        {beliefs.map((belief) => (
          <div className="flex h-full w-full" key={belief.id}>
            <AnimatedCard className="flex h-full w-full flex-1 flex-col gap-2">
              <CardHeader className="flex-0">
                <CardTitle>
                  <h3 className="font-semibold text-lg">{belief.title}</h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between">
                <p className="whitespace-pre-line break-words text-muted-foreground">
                  {belief.description}
                </p>
              </CardContent>
            </AnimatedCard>
          </div>
        ))}
      </div>
    </section>
  );
}
