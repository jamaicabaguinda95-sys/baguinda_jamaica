export const instant = false;

import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="mb-4 text-3xl font-bold">Project: {slug}</h1>

      <p>
        This is my project page. It contains information and details about
        the selected project.
      </p>

      <FavoriteButton />
    </main>
  );
}
