import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <div className="animate-fade space-y-8">
      <header className="max-w-2xl">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Skills</h1>
        <p className="mt-3 text-[var(--color-muted)]">
          Grouped by evidence from repositories and the resume. No speculative tool lists.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        {skillGroups.map((group, index) => (
          <section
            key={group.name}
            className="surface rounded-xl p-5 animate-rise"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <h2 className="font-display text-xl font-bold">{group.name}</h2>
            <p className="mt-1 text-sm text-[var(--color-faint)]">{group.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md bg-[var(--color-bg-soft)] px-2.5 py-1.5 text-xs text-[var(--color-muted)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
