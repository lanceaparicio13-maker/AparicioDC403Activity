import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Project Not Found
      </h1>

      <p className="mt-2">
        Sorry, the project you are looking does not exist.
      </p>

      <Link href="/" className="mt-4 inline-block underline">
        Back to Home
      </Link>
    </main>
  );
}
