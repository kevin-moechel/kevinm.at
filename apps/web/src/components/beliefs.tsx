export default function Beliefs() {
  return (
    <section className="mt-8 rounded-lg border" id="beliefs">
      <div className="border-b p-6">
        <h2 className="font-semibold text-xl">
          How to build great software fast
        </h2>
        <p className="text-muted-foreground">Principles I believe in.</p>
      </div>
      <div className="grid gap-4 p-6">
        <div className="rounded-xl border p-4">
          <div className="font-medium">Ship small, daily</div>
          <div className="text-muted-foreground text-sm">
            Prefer tiny PRs, trunk-based development, and continuous delivery.
          </div>
        </div>
        <div className="rounded-xl border p-4">
          <div className="font-medium">Own the feedback loop</div>
          <div className="text-muted-foreground text-sm">
            Tighten cycles with analytics, session replays, and direct
            customer chats.
          </div>
        </div>
        <div className="rounded-xl border p-4">
          <div className="font-medium">Pave golden paths</div>
          <div className="text-muted-foreground text-sm">
            Strong defaults for infra, auth, and UI remove yak-shaving.
          </div>
        </div>
        <div className="rounded-xl border p-4">
          <div className="font-medium">Automate quality</div>
          <div className="text-muted-foreground text-sm">
            Pre-commit lint, type-safe APIs, preview envs, and load tests.
          </div>
        </div>
      </div>
    </section>
  );
}
