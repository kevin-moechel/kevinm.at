import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const beliefs = [
  {
    id: 'avoid-formal-process',
    title: 'Avoid formal process',
    description:
      "The only valid reason to introduce a process is a growing org. Every other process's purpose is to hide a real problem - which is harder to fix.",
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
    <section className="mt-8" id="beliefs">
      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="font-semibold text-xl">
              My principles to build a great software organization
            </h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {beliefs.map((belief) => (
              <Card
                className="gap-2 bg-background duration-200 hover:shadow-lg"
                key={belief.id}
              >
                <CardHeader>
                  <CardTitle>
                    <h3 className="font-medium">{belief.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="max-w-[50ch] whitespace-pre-line break-words text-muted-foreground text-sm">
                    {belief.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
