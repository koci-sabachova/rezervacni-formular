import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { BrandMarks } from "@/components/BrandMarks";
import { CateringOrderForm } from "@/components/form/CateringOrderForm";
import { cateringApparelMenu } from "@/data/catering-apparel-menu";

export function generateMetadata(): Metadata {
  return {
    title: "Nabídka cateringu · Cobra",
    description: "Nabídka cateringu pro vaši akci — naklikejte si jídla a pošlete nám objednávku.",
  };
}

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
          Večeřní jídla lze také objednat přímo na místě; k tataráku i pomazánkám je k dispozici bezlepkový chléb.
        </p>
      </header>

      <CateringOrderForm
        menu={menu}
        draftKey="catering-order-draft-v1:apparel"
        showName={false}
        showPhone={false}
        showEmail={false}
        showEventDate={false}
        defaultNote="Počítáme s tím, že jídlo vydáváme ideálně v 17:30"
        categoryNotes={{ dezerty: "Vyberte si prosím jeden ze dvou." }}
      />
    </main>
  );
}
