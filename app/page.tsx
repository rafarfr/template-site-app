import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const siteName = "Nome do Cliente";

  return (
    <>
      <Header
        siteName={siteName}
        navItems={[
          { label: "Sobre", href: "#sobre" },
          { label: "Contato", href: "#contato" },
        ]}
      />

      <main className="mx-auto max-w-5xl px-6 py-24 text-center">
        <h1 className="font-[var(--font-display)] text-4xl font-bold text-brand-900 sm:text-5xl">
          Este é o ponto de partida, não o design final
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-neutral-600">
          Esta página existe só para confirmar que o scaffold está
          funcionando. O conteúdo e o visual reais entram na Fase 3 (Direção
          de Design) e Fase 4 (Construção) da skill{" "}
          <code>sites-clientes</code>, a partir do <code>briefing.md</code>{" "}
          deste projeto.
        </p>
      </main>

      <Footer siteName={siteName} />
    </>
  );
}
