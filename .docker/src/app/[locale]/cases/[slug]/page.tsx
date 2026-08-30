import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseSolver } from "@/components/CaseSolver";
import { findCaseBySlug, getAllCases, getCaseSlug } from "@/lib/case-utils";
import { getLocalizedCase } from "@/lib/case-localization";
import { getLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

interface CasePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllCases().map((caseData) => ({
      locale,
      slug: getCaseSlug(caseData),
    }))
  );
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const baseCaseData = findCaseBySlug(slug);
  const locale = await getLocale();

  if (!baseCaseData) {
    return {
      title: "Case not found | SQL Noir",
    };
  }

  const caseData = await getLocalizedCase(baseCaseData, locale);

  return {
    title: `${caseData.title} | SQLNoir`,
    description: caseData.description,
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const baseCaseData = findCaseBySlug(slug);

  if (!baseCaseData) {
    return notFound();
  }

  const locale = await getLocale();
  const caseData = await getLocalizedCase(baseCaseData, locale);

  return (
    <main className="min-h-screen bg-amber-50/50">
      <CaseSolver caseData={caseData} />
    </main>
  );
}
