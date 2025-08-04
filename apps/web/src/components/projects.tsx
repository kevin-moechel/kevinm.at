export default function Projects() {
    return (
        <section className="mt-8 rounded-lg border" id="projects">
            <div className="border-b p-6">
                <h2 className="font-semibold text-xl">Projects</h2>
                <p className="text-muted-foreground">
                    A few things I've built.
                </p>
            </div>
            <div className="grid gap-4 p-6 sm:grid-cols-2">
                <a
                    className="rounded-xl border p-4 hover:bg-muted"
                    href="/projects/project-1"
                >
                    {" "}
                    <div className="font-medium">Project One</div>
                    <div className="text-muted-foreground text-sm">
                        Short description about the project.
                    </div>
                </a>
                <a
                    className="rounded-xl border p-4 hover:bg-muted"
                    href="/projects/project-1"
                >
                    {" "}
                    <div className="font-medium">Project Two</div>
                    <div className="text-muted-foreground text-sm">
                        Short description about the project.
                    </div>
                </a>
            </div>
        </section>
    );
}
