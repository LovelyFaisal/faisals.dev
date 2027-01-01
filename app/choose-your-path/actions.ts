"use server";

import { PATHS, QUESTIONS, getFinalists, rankPaths, type PathId } from "@/lib/path-test";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The Audienceful draft to send: its id, or the slug made from its first saved title.
const DRAFT = "path-test-result";

function validAnswers(answers: unknown): answers is number[] {
  return (
    Array.isArray(answers) &&
    answers.length === QUESTIONS.length &&
    answers.every((a, i) => Number.isInteger(a) && a >= 0 && a < QUESTIONS[i].options.length)
  );
}

// Runs on the server only, so the Audienceful API key never reaches the browser.
export async function sendResult(
  input: string,
  answers: number[],
  pick: PathId | null,
): Promise<{ ok: boolean }> {
  const email = typeof input === "string" ? input.trim() : "";
  if (email.length > 254 || !EMAIL.test(email) || !validAnswers(answers)) return { ok: false };

  const finalists = getFinalists(answers);
  if (finalists.length ? !pick || !finalists.includes(pick) : pick !== null) return { ok: false };

  const key = process.env.audienceful;
  if (!key) {
    console.error("Path test: the `audienceful` env variable is missing");
    return { ok: false };
  }

  const [first, second, third] = rankPaths(answers, pick);
  const best = PATHS[first.id];

  try {
    const res = await fetch("https://api.audienceful.com/v2/transactional", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Api-Key": key },
      body: JSON.stringify({
        draft: DRAFT,
        email,
        subject: `نتيجة اختبارك: ${best.name}`,
        // Saves new people as newsletter subscribers; the form tells them so.
        // Existing contacts stay as they are, so anyone who unsubscribed stays unsubscribed.
        add_contact: true,
        // Used in the draft as {{event.path}}, {{event.match}} and so on.
        event_properties: {
          path: best.name,
          match: `${first.match}%`,
          summary: best.summary,
          why: best.why,
          first_step: best.firstStep,
          learn: best.learn.join("، "),
          second_path: PATHS[second.id].name,
          second_match: `${second.match}%`,
          second_summary: PATHS[second.id].summary,
          third_path: PATHS[third.id].name,
          third_match: `${third.match}%`,
          third_summary: PATHS[third.id].summary,
        },
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`Path test: Audienceful returned ${res.status}`, await res.text());
    return { ok: res.ok };
  } catch (error) {
    console.error("Path test: sending the result failed", error);
    return { ok: false };
  }
}
