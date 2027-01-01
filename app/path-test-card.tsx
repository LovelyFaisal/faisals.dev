import Link from "next/link";

const BRANCHES = 11;
const CHOSEN = 3;

export default function PathTestCard() {
  // Drawn last so the chosen branch sits on top of the others.
  const order = [...Array(BRANCHES).keys()].sort(
    (a, b) => Number(a === CHOSEN) - Number(b === CHOSEN),
  );

  return (
    <div className="border border-[#1c1c1c] rounded-xl py-3 px-4">
      <div className="flex h-full flex-col gap-4">
        <svg
          viewBox="0 0 320 180"
          className="w-full rounded-md aspect-video bg-[#0E0E11]"
          fill="none"
          aria-hidden
        >
          {order.map((i) => {
            const y = 20 + i * 14;
            const color = i === CHOSEN ? "var(--color-primary)" : "#334155";
            return (
              <g key={i}>
                <path
                  d={`M320 90 H250 C 170 90, 170 ${y}, 60 ${y}`}
                  stroke={color}
                  strokeWidth={i === CHOSEN ? 3 : 1.5}
                />
                <circle cx={56} cy={y} r={i === CHOSEN ? 5 : 3} fill={color} />
              </g>
            );
          })}
        </svg>
        <div className="text-[#94A3B8]">
          <p>اختر مسارك</p>
          <p>
            اختبار قصير من 12 سؤالاً يساعدك على معرفة المسار التقني الأقرب إليك
          </p>
        </div>
        <Link
          href="/choose-your-path"
          className="mt-auto text-sm w-full flex justify-center items-center gap-2 font-bold py-2 px-4 bg-primary hover:opacity-80 transition-opacity rounded-lg"
        >
          اختبر الآن
        </Link>
      </div>
    </div>
  );
}
