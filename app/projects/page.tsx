import Link from "next/link";
import { projects } from "../../lib/projects";

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">
        Projects
      </h1>

      <div className="space-y-2">
        {projects.map((project) => (
          <div key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="underline"
            >
              {project.name}
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
