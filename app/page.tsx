import Link from "next/link";
import { getPublishedPages } from "@/lib/api";

export default async function HomePage() {
  let pages: Awaited<ReturnType<typeof getPublishedPages>>["data"] = [];
  let projectName = "Marc Duval";

  try {
    const res = await getPublishedPages();
    pages = res.data;
    projectName = res.metadata?.projectName || projectName;
  } catch {}

  return (
    <main className="py-12 px-4">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12">
          <h1 className="text-3xl font-bold mb-2">Notes publiees</h1>
          <p className="text-gray-500">
            Articles, tutoriels et reflexions par {projectName}.
          </p>
        </div>

        {pages.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">
              Aucune note publiee pour le moment.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {pages.map((page) => (
              <Link
                key={page.id}
                href={`/pages/${page.id}`}
                className="group block border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                {page.coverUrl ? (
                  <div className="h-40 bg-gray-100 overflow-hidden">
                    <img
                      src={page.coverUrl}
                      alt={page.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                ) : (
                  <div className="h-40 bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
                    <span className="text-4xl">
                      {page.icon || "📝"}
                    </span>
                  </div>
                )}
                <div className="p-5">
                  <h2 className="text-lg font-semibold group-hover:text-indigo-600 transition-colors flex items-center gap-2">
                    {page.icon && <span>{page.icon}</span>}
                    {page.title}
                  </h2>
                  {page.publishedAt && (
                    <p className="text-sm text-gray-400 mt-2">
                      {new Date(page.publishedAt).toLocaleDateString("fr-FR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
