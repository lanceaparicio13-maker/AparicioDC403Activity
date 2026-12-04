import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Hey! boi, I am Lance Aparicio<br></br>
      </h1>

      <p className="mt-2">
        A student from MDC studying programming.
      </p>

      <Link
        href="/projects"
        className="text-blue-600 underline"
      >
        Here is some of my projects..
      </Link>
    </main>
  );
}