import { useId, useState } from "react";
import { formatCrore, formatRupees, monthlyPayment, priceInRupees } from "@/lib/loan";

export function LoanCalculator({ price }: { price: string }) {
  const total = priceInRupees(price);
  const downId = useId();
  const rateId = useId();
  const yearsId = useId();

  const [downPercent, setDownPercent] = useState(20);
  const [rate, setRate] = useState(8.75);
  const [years, setYears] = useState(20);

  if (!total) return null;

  const downAmount = Math.round((total * downPercent) / 100);
  const loanAmount = total - downAmount;
  const emi = monthlyPayment(loanAmount, rate, years);
  const totalRepay = emi * years * 12;
  const totalInterest = Math.max(0, totalRepay - loanAmount);

  const downValueText = `${downPercent}% · ${formatCrore(downAmount)}`;
  const rateValueText = `${rate}%`;
  const yearsValueText = `${years} ${years === 1 ? "year" : "years"}`;

  return (
    <section aria-labelledby="loan-calculator-title">
      <h2 id="loan-calculator-title" className="text-4xl">
        Home loan calculator
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        Move the sliders to see what this property could cost each month.
      </p>

      <div className="mt-8 grid border border-border bg-card sm:grid-cols-2">
        <div className="space-y-7 p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <label htmlFor={downId} className="eyebrow text-[0.62rem] text-muted-foreground">
                Down payment
              </label>
              <span className="shrink-0 font-display text-xl whitespace-nowrap">
                {downValueText}
              </span>
            </div>
            <input
              id={downId}
              type="range"
              min={10}
              max={90}
              step={5}
              value={downPercent}
              onChange={(e) => setDownPercent(Number(e.target.value))}
              aria-valuetext={downValueText}
              className="mt-3 h-6 w-full cursor-pointer accent-gold-deep"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <label htmlFor={rateId} className="eyebrow text-[0.62rem] text-muted-foreground">
                Yearly interest
              </label>
              <span className="shrink-0 font-display text-xl whitespace-nowrap">
                {rateValueText}
              </span>
            </div>
            <input
              id={rateId}
              type="range"
              min={6}
              max={14}
              step={0.05}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              aria-valuetext={rateValueText}
              className="mt-3 h-6 w-full cursor-pointer accent-gold-deep"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <label htmlFor={yearsId} className="eyebrow text-[0.62rem] text-muted-foreground">
                Loan period
              </label>
              <span className="shrink-0 font-display text-xl whitespace-nowrap">
                {yearsValueText}
              </span>
            </div>
            <input
              id={yearsId}
              type="range"
              min={5}
              max={30}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              aria-valuetext={yearsValueText}
              className="mt-3 h-6 w-full cursor-pointer accent-gold-deep"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-8 bg-ink p-6 text-ink-foreground sm:p-8">
          <div aria-live="polite">
            <p className="eyebrow text-[0.62rem] text-gold">Estimated monthly payment</p>
            <p data-testid="loan-emi" className="mt-4 font-display text-5xl text-gold">
              {formatRupees(emi)}
            </p>
          </div>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-ink-foreground/15 pb-3">
              <dt className="text-ink-muted">Loan amount</dt>
              <dd>{formatCrore(loanAmount)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-ink-foreground/15 pb-3">
              <dt className="text-ink-muted">Total interest</dt>
              <dd>{formatCrore(totalInterest)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-muted">Total you repay</dt>
              <dd>{formatCrore(totalRepay)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        An estimate only. Your bank decides the actual rate, fees and loan amount.
      </p>
    </section>
  );
}
