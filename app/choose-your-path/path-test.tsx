"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { PATHS, QUESTIONS, getFinalists, type PathId } from "@/lib/path-test";
import EmailStep from "./email-step";

export default function PathTest() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [pick, setPick] = useState<PathId | null>(null);
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Each answer swaps the content, so move keyboard and screen reader users to the new heading.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [step]);

  const goTo = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  // Close results get one more question, where the person picks between the leading paths.
  const finalists = step >= QUESTIONS.length ? getFinalists(answers) : [];
  const isFinal = step === QUESTIONS.length && finalists.length > 0;

  if (step >= QUESTIONS.length && !isFinal) {
    return (
      <EmailStep
        answers={answers}
        pick={pick}
        headingRef={heading}
        onBack={() => goTo(step - 1)}
        onRestart={() => {
          setAnswers([]);
          setPick(null);
          goTo(0);
        }}
      />
    );
  }

  const choose = (option: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = option;
      return next;
    });
    // A changed answer can change the leading paths.
    setPick(null);
    goTo(step + 1);
  };

  const question = isFinal
    ? "لو عملت في شيء واحد كل يوم، ماذا تختار؟"
    : QUESTIONS[step].text;
  const options = isFinal
    ? finalists.map((id) => ({
        text: PATHS[id].daily,
        selected: pick === id,
        onSelect: () => {
          setPick(id);
          goTo(step + 1);
        },
      }))
    : QUESTIONS[step].options.map(({ text }, i) => ({
        text,
        selected: answers[step] === i,
        onSelect: () => choose(i),
      }));

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="font-bold">اختر مسارك</h1>
          <p className="text-sm text-[#94A3B8]">
            {isFinal ? "سؤال أخير" : `السؤال ${step + 1} من ${QUESTIONS.length}`}
          </p>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-[#1c1c1c]" aria-hidden>
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${Math.min((step + 1) / QUESTIONS.length, 1) * 100}%` }}
          />
        </div>
      </div>

      <h2
        ref={heading}
        tabIndex={-1}
        className="text-2xl leading-relaxed font-bold outline-none md:text-[28px]"
      >
        {question}
      </h2>

      {/* Keyed by step so focus and hover styles don't carry over to the next question. */}
      <ul key={step} className="flex flex-col gap-3">
        {options.map(({ text, selected, onSelect }) => (
          <li key={text}>
            <button
              type="button"
              aria-pressed={selected}
              onClick={onSelect}
              className={`w-full cursor-pointer rounded-lg border px-5 py-4 text-start leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                selected
                  ? "border-primary bg-primary/10"
                  : "border-[#1f1f23] bg-[#0E0E11] hover:border-primary/60"
              }`}
            >
              {text}
            </button>
          </li>
        ))}
      </ul>

      <div className="min-h-9">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="inline-flex cursor-pointer items-center gap-2 rounded py-1 text-sm text-[#94A3B8] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <FiArrowRight size={16} aria-hidden />
            السؤال السابق
          </button>
        ) : (
          <p className="text-sm text-[#94A3B8]">
            اختر الإجابة الأقرب إليك. لا توجد إجابة صحيحة أو خاطئة.
          </p>
        )}
      </div>
    </div>
  );
}
