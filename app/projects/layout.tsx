export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <header className="p-4">
        <h2 className="text-lg font-bold">
          My Project Collection
        </h2>
      </header>

      {children}
    </div>
  );
}
