import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { BrandMarks } from "@/components/BrandMarks";
import { CateringOrderForm } from "@/components/form/CateringOrderForm";
import { cateringApparelMenu } from "@/data/catering-apparel-menu";
import { formatCzk } from "@/lib/catering/calculate";

export function generateMetadata(): Metadata {
  return {
    title: "Nabídka cateringu · Cobra",
    description: "Nabídka cateringu pro vaši akci — naklikejte si jídla a pošlete nám objednávku.",
  };
}

const VECERE = [
  {
    nazev: "Krokety s trhaným vepřovým a cheddarem, slaninový jam, jalapeño relish & BBQ majonéza",
    cena: 245,
  },
  {
    nazev: "Smažené kuřecí stripsy, sushi rýže, mrkev, okurka, červené zelí, edamame, sezam, koriandr & arašídová omáčka",
    cena: 245,
  },
  {
    nazev: "Langoš se šlehanou brynzou, nakládaný lilek s chilli papričkami, smažená cibulka, pažitka & tymiánový med",
    cena: 245,
  },
  {
    nazev: "Mezze talíř s falafelem — Baba ganoush, hummus ze žlutého hrachu, muhammara z vlašských ořechů, nakládaná zelenina, olivy, dukkah, granátové jablko, bylinky & focaccia",
    cena: 255,
  },
  {
    nazev: "Mezze talíř s grilovaným halloumi — Baba ganoush, hummus ze žlutého hrachu, muhammara z vlašských ořechů, nakládaná zelenina, olivy, dukkah, granátové jablko, bylinky & focaccia",
    cena: 265,
  },
  {
    nazev: "Mezze talíř s klobáskami merguez — Baba ganoush, hummus ze žlutého hrachu, muhammara z vlašských ořechů, nakládaná zelenina, olivy, dukkah, granátové jablko, bylinky & focaccia",
    cena: 275,
  },
];

const DEZERTY = [
  { nazev: "Čokoládový mousse s mangem", cena: 95 },
  { nazev: "Kokosový tapiokový puding s mangem", cena: 85 },
];

export default async function CateringApparelPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "cs") notFound();
  setRequestLocale(locale);

  const menu = {
    items: cateringApparelMenu,
    source: "snapshot" as const,
    fetchedAt: new Date().toISOString(),
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:py-20">
      <header className="mb-10">
        <div className="flex items-center gap-3">
          <BrandMarks />
          <h1 className="text-4xl sm:text-5xl text-[var(--color-text)]">Nabídka cateringu</h1>
        </div>
        <p className="mt-4 max-w-prose text-[var(--color-text-muted)] leading-relaxed">
          Naklikejte si položky a pošlete nám objednávku — ozveme se s potvrzením.
        </p>
      </header>

      <CateringOrderForm menu={menu} draftKey="catering-order-draft-v1:apparel" />

      {/* Aktuální večeře — informační sekce */}
      <section className="mt-16 pt-10 border-t border-[var(--color-border)]">
        <h2 className="text-2xl sm:text-3xl text-[var(--color-text)] mb-2">Naše aktuální večeře</h2>
        <p className="text-[var(--color-text-muted)] mb-6 leading-relaxed max-w-prose">
          Jídla z večeřového menu lze objednat předem jako součást cateringu, nebo je lze objednat
          přímo na místě — spolu s celodenní hojností pomazánek (hummus, baba ganoush, muhammara).
          K pomazánkám i k tataráku je možný bezlepkový chléb.
        </p>
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden">
          <div className="divide-y divide-[var(--color-border)]">
            {VECERE.map((item) => (
              <div key={item.nazev} className="flex items-baseline justify-between gap-4 px-5 py-4">
                <span className="text-sm text-[var(--color-text)] leading-snug">{item.nazev}</span>
                <span className="shrink-0 text-sm font-medium text-[var(--color-text)]">
                  {formatCzk(item.cena)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-[var(--color-border)] px-5 py-3">
            <p className="text-xs uppercase tracking-widest text-[var(--color-text-subtle)] mb-2">
              Na výběr jeden ze dvou dezertů
            </p>
            <div className="divide-y divide-[var(--color-border)]">
              {DEZERTY.map((item) => (
                <div key={item.nazev} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-sm text-[var(--color-text)]">{item.nazev}</span>
                  <span className="shrink-0 text-sm font-medium text-[var(--color-text)]">
                    {formatCzk(item.cena)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
