import { NextRequest, NextResponse } from "next/server";
import { getAllCases } from "@/lib/case-utils";
import { getLocalizedCase } from "@/lib/case-localization";

export async function POST(req: NextRequest) {
  let body: { caseId?: string; answer?: string; locale?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { caseId, answer, locale = "fr" } = body;

  if (!caseId || !answer) {
    return NextResponse.json(
      { error: "Missing caseId or answer" },
      { status: 400 }
    );
  }

  const caseData = getAllCases().find((c) => c.id === caseId);
  if (!caseData) {
    return NextResponse.json({ error: "Case not found" }, { status: 404 });
  }

  const localizedCase = await getLocalizedCase(caseData, locale);

  const isCorrect =
    answer.trim().toLowerCase() ===
    localizedCase.solution.answer.toLowerCase();

  return NextResponse.json({
    correct: isCorrect,
    ...(isCorrect
      ? {
          explanation: localizedCase.solution.explanation,
          successMessage: localizedCase.solution.successMessage,
        }
      : {}),
  });
}
