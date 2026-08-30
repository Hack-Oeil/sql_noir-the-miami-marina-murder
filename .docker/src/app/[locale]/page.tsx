import type { Metadata } from "next";
import { CaseSolver } from "@/components/CaseSolver";
import miamiMarinaMurderCase from "@/cases/case-003";
import { getLocalizedCase } from "@/lib/case-localization";
import { getLocale } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const caseData = await getLocalizedCase(miamiMarinaMurderCase, locale);

  return {
    title: `${caseData.title} | SQLNoir`,
    description: caseData.description,
  };
}

export default async function HomePage() {
  const locale = await getLocale();
  const caseData = await getLocalizedCase(miamiMarinaMurderCase, locale);

  return (
    <main className="min-h-screen bg-amber-50/50">
      <CaseSolver caseData={caseData} />
    </main>
  );
}
