"use client";

import React, { useEffect, useRef, useState } from "react";
import { Send, Loader2, ShieldCheck, Fingerprint } from "lucide-react";
import confetti from "canvas-confetti";
import type { Case } from "../../types";
import { useTranslations } from "next-intl";

interface SolutionSubmissionProps {
  caseData: Case;
  onSolve: () => void;
  caseStartTime?: number;
}

export function SolutionSubmission({
  caseData,
  onSolve,
}: SolutionSubmissionProps) {
  const t = useTranslations();
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setAttempts(attempts + 1);

    try {
      const normalizedInput = answer.trim().toLowerCase();
      const normalizedSolution = caseData.solution.answer.trim().toLowerCase();

      const isAnswerCorrect = normalizedInput === normalizedSolution;

      setIsCorrect(isAnswerCorrect);
      setSubmitted(true);

      if (isAnswerCorrect) {
        onSolve();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An error occurred while validating answer"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const showSuccess = submitted && isCorrect;
  const showIncorrect = submitted && !isCorrect;

  const resultRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!submitted) return;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    resultRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  }, [submitted, isCorrect]);

  // Confetti effect
  useEffect(() => {
    if (!showSuccess) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const colors = ["#b45309", "#78350f", "#fcd34d", "#fef3c7", "#1c1917"];
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 55,
      startVelocity: 45,
      origin: { x: 0, y: 0.9 },
      colors,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 55,
      startVelocity: 45,
      origin: { x: 1, y: 0.9 },
      colors,
    });

    const popTimer = window.setTimeout(() => {
      confetti({
        particleCount: 30,
        spread: 70,
        startVelocity: 35,
        origin: { x: 0.5, y: 0.55 },
        colors,
      });
    }, 180);

    return () => window.clearTimeout(popTimer);
  }, [showSuccess]);

  if (showSuccess) {
    return (
      <div ref={resultRef} className="max-w-2xl mx-auto scroll-mt-28">
        <section className="animate-card-reveal rounded-xl border border-amber-900/15 bg-amber-50 shadow-lg">
          <div className="space-y-5 p-5 sm:p-7">
            {/* Wax seal badge */}
            <div className="flex flex-col items-center text-center">
              <div className="animate-badge-pop flex h-16 w-16 items-center justify-center rounded-full bg-amber-800 shadow-md ring-4 ring-amber-200">
                <ShieldCheck
                  className="h-8 w-8 text-amber-50"
                  strokeWidth={1.75}
                />
              </div>
              <p className="mt-3 font-detective text-[11px] uppercase tracking-[0.3em] text-amber-700">
                {t('solution.caseClosedStamp')}
              </p>
              <h3 className="text-balance font-detective text-2xl leading-tight text-amber-900 sm:text-3xl">
                {t('solution.caseSolved')}
              </h3>
              <p className="mt-3 max-w-md text-pretty text-base leading-6 text-amber-900 font-semibold bg-amber-200/60 p-3 rounded-lg border border-amber-300">
                {caseData.solution.successMessage}
              </p>
              <span className="mt-3 inline-flex items-center rounded-full bg-amber-100 px-3 py-1 font-detective text-sm font-bold tabular-nums text-amber-900">
                +{caseData.xpReward} XP
              </span>
            </div>

            {/* Explanation */}
            <div className="rounded-lg border border-amber-900/10 bg-white/60 p-4">
              <h4 className="mb-1.5 font-detective text-base text-amber-900">
                {t('solution.explanation')}
              </h4>
              <p className="leading-7 text-amber-800">
                {caseData.solution.explanation}
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div ref={resultRef} className="max-w-2xl mx-auto scroll-mt-28">
      <section className="rounded-xl border border-amber-900/15 bg-amber-50 shadow-lg">
        <div className="space-y-5 p-5 sm:p-7">
          <h3 className="font-detective text-2xl leading-tight text-amber-900 sm:text-3xl">
            {t('solution.submitFindings')}
          </h3>
          {showIncorrect ? (
            <div className="animate-shake rounded-lg border border-amber-900/15 bg-amber-100/60 p-4 sm:p-5 space-y-3">
              <div className="flex items-start gap-3">
                <Fingerprint className="w-6 h-6 text-amber-800 flex-shrink-0" />
                <div>
                  <h4 className="font-detective text-xl text-amber-900">
                    {t('solution.notQuiteRight')}
                  </h4>
                  <p className="text-amber-800 mt-1">
                    {t('solution.tryAgainMessage')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex items-center justify-center rounded-lg bg-amber-800 px-5 py-2.5 font-detective leading-none text-amber-50 shadow-sm transition-[background-color,box-shadow,transform] duration-200 hover:bg-amber-700 hover:shadow-md active:scale-[0.96]"
              >
                {t('solution.tryAgain')}
              </button>
            </div>
          ) : (
            <p className="text-amber-800 leading-6">
              {t('solution.submitDescription')}
            </p>
          )}

          {!showIncorrect && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="block font-detective text-amber-800">
                  {t('solution.yourAnswer')}
                </label>
                <input
                  type="text"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="w-full bg-white border border-amber-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-amber-950 font-medium"
                  placeholder={t('solution.enterAnswer')}
                  disabled={isLoading}
                />
                <p className="text-sm text-amber-700">
                  {t('solution.answerHint')}
                </p>
              </div>

              {error && (
                <div className="bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:justify-end">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`inline-flex items-center justify-center gap-2 rounded-lg bg-amber-700 px-6 py-3 font-detective leading-none text-amber-100 shadow-sm transition-[background-color,box-shadow,transform] duration-200 hover:bg-amber-600 hover:shadow-md active:scale-[0.96] ${
                    isLoading ? "opacity-75 cursor-not-allowed" : ""
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                      <span className="leading-none">{t('solution.submitting')}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 shrink-0 translate-y-[1px]" />
                      <span className="leading-none">{t('solution.submitSolution')}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
