"use client";

type Props = {
  error: Error;
};

export default function ProjectsError({ error }: Props) {
  const retry = () => {
    window.location.reload();
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Something Went Wrong
      </h1>

      <p className="mt-2">
        {error.message}
      </p>

      <button
        onClick={retry}
        className="mt-4 underline"
      >
        Try again
      </button>
    </main>
  );
}
