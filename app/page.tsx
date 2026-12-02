import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Heyy!! ako diay si Lance Aparicio
      </h1>

      <p className="mt-2">
        Welcome to my project! 
        just learn and enjoy..
      </p>

      <Link href="/projects" className="text-blue-600 underline">
        Here's some of my projects
      </Link>
    </main>
  );
}
