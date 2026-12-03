import { Calculator, RotateCcw } from "lucide-react";
import type {
  FormEvent,
  Dispatch,
  SetStateAction,
} from "react";

export interface CalculatorValues {
  amount: string;
  interestRate: string;
  tenure: string;
}

interface CalculatorFormProps {
  values: CalculatorValues;
  setValues: Dispatch<SetStateAction<CalculatorValues>>;
  onCalculate: (event: FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
}

export default function CalculatorForm({
  values,
  setValues,
  onCalculate,
  onReset,
}: CalculatorFormProps) {
  const handleChange = (
    field: keyof CalculatorValues,
    value: string
  ) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-base font-medium text-slate-800 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100";

  return (
    <form onSubmit={onCalculate} className="space-y-6">
      <div>
        <label
          htmlFor="loanAmount"
          className="text-sm font-semibold text-slate-700"
        >
          Loan Amount (₹)
        </label>

        <input
          id="loanAmount"
          type="number"
          min="1"
          step="any"
          required
          placeholder="Enter loan amount"
          value={values.amount}
          onChange={(e) => handleChange("amount", e.target.value)}
          className={inputClass}
        />
        <p className="mt-1.5 text-xs text-slate-400">
          Enter the total loan amount in rupees.
        </p>
      </div>

      <div>
        <label
          htmlFor="interestRate"
          className="text-sm font-semibold text-slate-700"
        >
          Annual Interest Rate (%)
        </label>

        <div className="relative">
          <input
            id="interestRate"
            type="number"
            min="0"
            step="any"
            required
            placeholder="e.g. 8.5"
            value={values.interestRate}
            onChange={(e) =>
              handleChange("interestRate", e.target.value)
            }
            className={inputClass}
          />
          <span className="absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-slate-500">
            %
          </span>
        </div>
        <p className="mt-1.5 text-xs text-slate-400">
          Enter the yearly interest rate.
        </p>
      </div>

      <div>
        <label
          htmlFor="tenure"
          className="text-sm font-semibold text-slate-700"
        >
          Loan Tenure (Years)
        </label>

        <input
          id="tenure"
          type="number"
          min="0.01"
          step="any"
          required
          placeholder="e.g. 5"
          value={values.tenure}
          onChange={(e) => handleChange("tenure", e.target.value)}
          className={inputClass}
        />

        <p className="mt-1.5 text-xs text-slate-400">
          Enter the repayment duration in years.
        </p>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button
          type="submit"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 font-semibold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 active:scale-[0.98]"
        >
          <Calculator size={19} />
          Calculate EMI
        </button>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 font-semibold text-slate-600 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
        >
          <RotateCcw size={18} />
          Reset
        </button>
      </div>
    </form>
  );
}
