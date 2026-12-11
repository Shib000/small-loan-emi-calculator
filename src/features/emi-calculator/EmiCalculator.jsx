import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, IndianRupee, RotateCcw } from 'lucide-react';

const defaults = { amount: '2500000', rate: '8.5', years: '20' };
const currency = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

function getEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 1200;
  if (monthlyRate === 0) return principal / months;
  const factor = (1 + monthlyRate) ** months;
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function EmiCalculator() {
  const [values, setValues] = useState(defaults);
  const principal = Number(values.amount);
  const rate = Number(values.rate);
  const years = Number(values.years);
  const errors = {
    amount: !Number.isFinite(principal) || principal < 10000 || principal > 100000000,
    rate: !Number.isFinite(rate) || rate < 0 || rate > 36,
    years: !Number.isFinite(years) || years < 1 || years > 30,
  };
  const valid = Object.values(errors).every((error) => !error);
  const results = useMemo(() => {
    if (!valid) return null;
    const months = Math.round(years * 12);
    const emi = getEMI(principal, rate, months);
    const total = emi * months;
    return { emi, interest: total - principal, total, months };
  }, [principal, rate, years, valid]);

  function update(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function field(key, label, hint, suffix, min, max, step = 1) {
    const message = errors[key] ? {
      amount: 'Enter an amount from ₹10,000 to ₹10 crore.',
      rate: 'Enter a rate from 0% to 36%.',
      years: 'Choose a tenure from 1 to 30 years.',
    }[key] : '';
    return <label className="field" key={key}>
      <span className="field-heading"><span>{label}</span><span className="hint">{hint}</span></span>
      <span className={`input-wrap ${message ? 'invalid' : ''}`}>
        {key === 'amount' && <IndianRupee size={17} strokeWidth={1.8} aria-hidden="true" />}
        <input
          type="number" inputMode="decimal" value={values[key]} min={min} max={max} step={step}
          aria-label={label} aria-invalid={Boolean(message)} aria-describedby={`${key}-error`}
          onChange={(event) => update(key, event.target.value)}
        />
        <span className="suffix">{suffix}</span>
      </span>
      <span id={`${key}-error`} className="error" aria-live="polite">{message || ' '}</span>
    </label>;
  }

  return <main className="page-shell">
    <header className="topbar">
      <a className="brand" href="#top" aria-label="EMI Planner home"><span className="brand-mark"><span /></span><span>pocket<span className="brand-light">plan</span></span></a>
      <span className="top-note"><span className="status-dot" /> A clearer way to plan</span>
    </header>

    <section className="hero" id="top">
      <div className="eyebrow"><span className="eyebrow-line" /> LOAN PLANNER <span className="eyebrow-line" /></div>
      <h1>Know your monthly.<br /><em>Plan what’s next.</em></h1>
      <p className="intro">A little clarity goes a long way. Shape your loan around the life you want.</p>
    </section>

    <section className="calculator" aria-label="Loan EMI calculator">
      <div className="input-panel">
        <div className="panel-title-row"><div><span className="step-label">01 — YOUR LOAN</span><h2>Set the details</h2></div><button className="reset" type="button" onClick={() => setValues(defaults)} aria-label="Reset values"><RotateCcw size={15} /> Reset</button></div>
        <div className="fields">
          {field('amount', 'Loan amount', 'How much do you need?', 'INR', 10000, 100000000, 10000)}
          {field('rate', 'Interest rate', 'Annual rate', '% p.a.', 0, 36, 0.1)}
          {field('years', 'Loan tenure', 'Repayment period', 'Years', 1, 30, 1)}
        </div>
        <div className="assumption"><span className="info-mark">i</span><p>We use a fixed interest rate for the full tenure. Your lender’s offer may differ.</p></div>
      </div>
      <div className="result-panel">
        <span className="step-label light">02 — YOUR ESTIMATE</span>
        <div className="result-heading"><h2>Monthly EMI</h2><span className="sparkle">✳</span></div>
        <div className="emi-value" aria-live="polite">{results ? <><span>₹</span>{currency.format(Math.round(results.emi))}</> : <span className="placeholder">Enter valid details</span>}</div>
        <div className="result-divider" />
        <div className="summary-row"><span>Total interest</span><strong>{results ? `₹${currency.format(Math.round(results.interest))}` : '—'}</strong></div>
        <div className="summary-row"><span>Total repayment</span><strong>{results ? `₹${currency.format(Math.round(results.total))}` : '—'}</strong></div>
        <div className="summary-row"><span>Number of payments</span><strong>{results ? `${results.months} months` : '—'}</strong></div>
        <div className="result-footer"><span><Check size={14} /> Estimate updated as you type</span><ArrowUpRight size={17} /></div>
      </div>
    </section>

    <section className="formula-note"><span className="note-icon">↗</span><p><strong>How it’s calculated</strong><br />EMI = P × r × (1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1), where <em>P</em> is your loan amount, <em>r</em> the monthly interest rate and <em>n</em> the number of monthly payments.</p></section>
    <footer><span>MADE FOR THE BIG PICTURE.</span><span>Plan with confidence <span className="footer-star">✳</span></span></footer>
  </main>;
}

