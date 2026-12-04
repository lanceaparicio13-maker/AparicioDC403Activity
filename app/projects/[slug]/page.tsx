import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/projects";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  if (slug === "broken") {
    throw new Error("Something went wrong while loading this project.");
  }
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        {project.name}
      </h1>

      <p className="mt-2">
        {project.description}
      </p>

      <Link href="/projects" className="mt-4 inline-block underline">
        Back to Projects
      </Link>
    </main>
  );
}
