import { Compass } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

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
    <section className="mt-10 space-y-6 py-14" id="beliefs">
      {/* Text */}
      <div className="space-y-4 text-center">
        <div className="inline-flex items-center gap-2">
          <Compass className="h-6 w-6 text-primary" />
          <span className="font-medium text-primary text-sm uppercase tracking-wide">
            Leadership Philosophy
          </span>
        </div>
        <h2 className="font-semibold text-3xl">
          My principles to build a great software organization
        </h2>
        <p className="text-center text-lg text-muted-foreground leading-relaxed">
          Core beliefs that guide how I approach engineering leadership and team
          building.
        </p>
      </div>
      {/* Belief Cards */}
      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
        {beliefs.map((belief) => (
          <Card
            className="hover:-translate-y-1 gap-2 duration-200 hover:shadow-lg"
            key={belief.id}
          >
            <CardHeader>
              <CardTitle>
                <h3 className="font-semibold text-lg">{belief.title}</h3>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line break-words text-muted-foreground">
                {belief.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
