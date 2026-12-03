import { useState, type FormEvent } from "react";
import { Calculator, Info, ShieldCheck } from "lucide-react";

import Header from "./components/Header";
import CalculatorForm, {
  type CalculatorValues,
} from "./components/CalculatorForm";
import EmiResult from "./components/EmiResult";

import {
  calculateEMI,
  type EMIResult,
} from "./utils/calculateEMI";

function App() {
  const [values, setValues] = useState<CalculatorValues>({
    amount: "",
    interestRate: "",
    tenure: "",
  });

  const [result, setResult] = useState<EMIResult | null>(null);
  const [principal, setPrincipal] = useState(0);
  const [error, setError] = useState("");

  const handleCalculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setResult(null);

    const amount = Number(values.amount);
    const rate = Number(values.interestRate);
    const tenure = Number(values.tenure);

    if (
      !values.amount.trim() ||
      !values.interestRate.trim() ||
      !values.tenure.trim()
    ) {
      setError("Please fill in all the required fields.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Loan amount must be greater than zero.");
      return;
    }

    if (!Number.isFinite(rate) || rate < 0) {
      setError("Interest rate cannot be negative.");
      return;
    }

    if (!Number.isFinite(tenure) || tenure <= 0) {
      setError("Loan tenure must be greater than zero.");
      return;
    }

    if (!Number.isFinite(tenure * 12) || tenure * 12 < 1) {
      setError("Loan tenure must be at least one month.");
      return;
    }

    const calculatedResult = calculateEMI(amount, rate, tenure);

    if (
      !Number.isFinite(calculatedResult.monthlyEMI) ||
      !Number.isFinite(calculatedResult.totalInterest) ||
      !Number.isFinite(calculatedResult.totalPayment)
    ) {
      setError("Unable to calculate EMI. Please check your inputs.");
      return;
    }

    setPrincipal(amount);
    setResult(calculatedResult);
  };

  const handleReset = () => {
    setValues({
      amount: "",
      interestRate: "",
      tenure: "",
    });

    setResult(null);
    setPrincipal(0);
    setError("");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        {/* Hero Section */}
        <section className="mx-auto mb-10 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700">
            <ShieldCheck size={15} />
            Smart Financial Planning
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Calculate Your Loan
            <span className="block text-blue-700">
              EMI Easily
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            Plan your monthly repayments with confidence.
            Enter your loan details and calculate your estimated
            EMI, total interest and total repayment amount.
          </p>
        </section>

        {/* Calculator Section */}
        <section className="mx-auto grid max-w-5xl grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8">
          {/* Input Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Calculator size={23} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Loan Details
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your loan information
                </p>
              </div>
            </div>

            <CalculatorForm
              values={values}
              setValues={setValues}
              onCalculate={handleCalculate}
              onReset={handleReset}
            />

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
              >
                {error}
              </div>
            )}
          </div>

          {/* Result Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-7">
              <h3 className="text-xl font-bold text-slate-900">
                Calculation Results
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Your estimated loan repayment summary
              </p>
            </div>

            {result ? (
              <EmiResult
                result={result}
                principal={principal}
              />
            ) : (
              <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                  <Calculator size={30} />
                </div>

                <h4 className="mt-5 text-lg font-bold text-slate-800">
                  Your results will appear here
                </h4>

                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                  Enter your loan amount, interest rate and tenure,
                  then click Calculate EMI to view your results.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Information Section */}
        <section className="mx-auto mt-10 max-w-5xl rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <Info
              size={21}
              className="mt-0.5 shrink-0 text-blue-700"
            />

            <div>
              <h3 className="font-bold text-slate-900">
                How is EMI calculated?
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                EMI (Equated Monthly Instalment) is the fixed
                monthly amount paid towards a loan. It includes
                both principal and interest.
              </p>

              <p className="mt-3 overflow-x-auto rounded-lg bg-white p-3 text-center font-mono text-sm font-semibold text-blue-800">
                EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)
              </p>

              <p className="mt-3 text-xs leading-6 text-slate-500">
                P = Principal amount | R = Monthly interest rate |
                N = Total number of monthly instalments.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-slate-200 pt-6 text-center">
          <p className="text-sm text-slate-500">
            Loan EMI Calculator
          </p>
          <p className="mt-1 text-xs text-slate-400">
            For financial planning and estimation purposes only.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;

