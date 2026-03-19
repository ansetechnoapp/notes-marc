import Link from "next/link";
import { getPageById } from "@/lib/api";
import BlockRenderer from "@/components/BlockRenderer";

export default async function NotePageDetail({
  params,
}: {
  params: Promise<{ pageId: string }>;
}) {
  const { pageId } = await params;
  let page: Awaited<ReturnType<typeof getPageById>>["data"]["page"] | null = null;
  let blocks: Awaited<ReturnType<typeof getPageById>>["data"]["blocks"] = [];
  let error: string | null = null;

  try {
    const res = await getPageById(pageId);
    page = res.data.page;
    blocks = res.data.blocks;
  } catch (e) {
    error = e instanceof Error ? e.message : "Page introuvable";
  }

  if (error || !page) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Page introuvable</h1>
          <p className="text-gray-500 mb-6">{error}</p>
          <Link href="/" className="text-indigo-600 hover:underline">
            Retour aux notes
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      {page.coverUrl && (
        <div className="h-64 bg-gray-100 overflow-hidden">
          <img
            src={page.coverUrl}
            alt={page.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="mb-8">
          {page.icon && (
            <span className="text-4xl mb-4 block">{page.icon}</span>
          )}
          <h1 className="text-3xl font-bold mb-2">{page.title}</h1>
          {page.publishedAt && (
            <p className="text-sm text-gray-400">
              Publie le{" "}
              {new Date(page.publishedAt).toLocaleDateString("fr-FR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          )}
        </div>

        {blocks.length > 0 ? (
          <BlockRenderer blocks={blocks} />
        ) : (
          <p className="text-gray-400 text-center py-8">
            Contenu en cours de creation...
          </p>
        )}

        <div className="mt-12 pt-6 border-t border-gray-200">
          <Link
            href="/"
            className="text-indigo-600 hover:underline text-sm"
          >
            &larr; Retour aux notes
          </Link>
        </div>
      </div>
    </main>
  );
}
