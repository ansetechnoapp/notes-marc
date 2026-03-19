import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="py-16 px-4">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold mb-6">A propos</h1>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            Bienvenue sur mon espace de notes publiques. Je partage ici mes
            articles, tutoriels et reflexions sur des sujets varies.
          </p>
          <p>
            Ce site est propulse par{" "}
            <a
              href="https://zoddev.site"
              className="text-indigo-600 hover:underline"
              target="_blank"
              rel="noopener"
            >
              ZodBack
            </a>
            , une plateforme multi-tenant qui permet de gerer et publier du
            contenu via une API REST.
          </p>
          <p>
            Les notes sont creees dans le dashboard ZodBack puis publiees ici
            automatiquement.
          </p>
        </div>
        <div className="mt-8">
          <Link href="/" className="text-indigo-600 hover:underline text-sm">
            &larr; Voir les notes
          </Link>
        </div>
      </div>
    </main>
  );
}
