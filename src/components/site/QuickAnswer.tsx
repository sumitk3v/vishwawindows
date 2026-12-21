import { answers } from "@/config/answers";
import { business } from "@/config/business";

const facts = [
  ["Business", `${business.name}, workshop at IIT Market, Powai, Mumbai 400076`],
  [
    "Areas served",
    "Powai, Hiranandani, Chandivali, Saki Vihar, Vikhroli East, Ghatkopar, Kanjurmarg, Bhandup, Mulund",
  ],
  ["Price", "Confirmed on WhatsApp after you send a photo or video"],
  ["Warranty", "6 months on parts and work"],
  ["Phone and WhatsApp", business.phone],
] as const;

export function QuickAnswer({ path }: { path: string }) {
  const answer = answers[path];
  if (!answer) return null;

  return (
    <section aria-labelledby="quick-answer-title" className="bg-secondary/5 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <div id="quick-answer">
          <h2
            id="quick-answer-title"
            className="text-2xl sm:text-3xl font-black uppercase tracking-wide text-primary font-display"
          >
            {answer.q}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed font-medium text-slate-800">{answer.a}</p>
        </div>
        <dl className="mt-6 grid gap-x-8 border-t border-primary/20 sm:grid-cols-2">
          {facts.map(([term, value]) => (
            <div key={term} className="border-b border-primary/10 py-3">
              <dt className="text-[12px] font-black uppercase tracking-wider text-primary">
                {term}
              </dt>
              <dd className="mt-1 text-[14px] leading-relaxed font-medium text-slate-700">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
