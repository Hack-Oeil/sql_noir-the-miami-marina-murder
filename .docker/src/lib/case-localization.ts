import type { Case } from "@/types";

export async function getLocalizedCase(
  caseData: Case,
  locale: string,
): Promise<Case> {
  try {
    const narratives = await import(
      `../../messages/cases/${locale}/${caseData.id}.json`
    );
    const t = narratives.default || narratives;
    return {
      ...caseData,
      title: t.title || caseData.title,
      description: t.description || caseData.description,
      brief: t.brief || caseData.brief,
      objectives: t.objectives || caseData.objectives,
      solution: {
        ...caseData.solution,
        answer: t.solution?.answer ?? caseData.solution.answer,
        successMessage:
          t.solution?.successMessage || caseData.solution.successMessage,
        explanation: t.solution?.explanation || caseData.solution.explanation,
      },
    };
  } catch {
    return caseData;
  }
}
