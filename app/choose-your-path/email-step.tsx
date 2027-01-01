"use client";

import { useState, type FormEvent, type Ref } from "react";
import type { PathId } from "@/lib/path-test";
import { sendResult } from "./actions";

export default function EmailStep({
  answers,
  pick,
  headingRef,
  onBack,
  onRestart,
}: {
  answers: number[];
  pick: PathId | null;
  headingRef: Ref<HTMLHeadingElement>;
  onBack: () => void;
  onRestart: () => void;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const sent = status === "sent";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const { ok } = await sendResult(email, answers, pick);
      setStatus(ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const linkButton =
    "w-fit cursor-pointer rounded py-1 text-sm text-[#94A3B8] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-8">
      <div className="flex flex-col gap-3" role="status">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl leading-relaxed font-bold outline-none md:text-[28px]"
        >
          {sent ? "نتيجتك في الطريق إليك" : "انتهيت! أين نرسل نتيجتك؟"}
        </h1>
        <p className="leading-loose text-[#cbd5e1]">
          {sent ? (
            <>
              ستصلك خلال دقائق على <bdi className="font-bold text-white">{email}</bdi>. إن لم
              تجدها، فابحث في مجلد الرسائل غير المرغوبة.
            </>
          ) : (
            "أدخل بريدك الإلكتروني لتصلك النتيجة: المسار الأقرب إليك، ولماذا يناسبك، وكيف تبدأ فيه."
          )}
        </p>
      </div>

      {sent ? (
        <div className="flex flex-wrap gap-6">
          <button type="button" onClick={() => setStatus("idle")} className={linkButton}>
            إرسال إلى بريد آخر
          </button>
          <button type="button" onClick={onRestart} className={linkButton}>
            أعد الاختبار
          </button>
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label htmlFor="result-email" className="text-sm text-[#94A3B8]">
              البريد الإلكتروني
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="result-email"
                type="email"
                dir="ltr"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "sending"}
                className="min-w-0 flex-1 rounded-lg border border-[#292929] bg-[#0E0E11] px-4 py-3 text-white placeholder-[#64748B] outline-none transition-colors focus:border-primary disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="cursor-pointer rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
              >
                {status === "sending" ? "جاري الإرسال..." : "أرسل النتيجة"}
              </button>
            </div>
            <p className="text-sm text-[#94A3B8]">
              بإرسال بريدك تشترك أيضاً في النشرة البريدية، ويمكنك إلغاء الاشتراك في أي وقت.
            </p>
            {status === "error" && (
              <p role="alert" className="text-sm text-red-400">
                لم نتمكن من إرسال النتيجة. تأكد من البريد ثم حاول مرة أخرى، إجاباتك محفوظة.
              </p>
            )}
          </form>
          <button type="button" onClick={onBack} className={linkButton}>
            السؤال السابق
          </button>
        </>
      )}
    </div>
  );
}
