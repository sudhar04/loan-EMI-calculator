import {
  Wallet,
  TrendingUp,
  IndianRupee,
  Calculator,
} from "lucide-react";
import type { EMIResult } from "../utils/calculateEMI";

interface EmiResultProps {
  result: EMIResult;
  principal: number;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);

export default function EmiResult({
  result,
  principal,
}: EmiResultProps) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-900 p-6 text-white sm:p-8">
        <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
          <Calculator size={19} />
          Your Monthly EMI
        </div>

        <h2 className="mt-4 break-words text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {formatCurrency(result.monthlyEMI)}
        </h2>

        <p className="mt-3 text-sm text-blue-100">
          Your estimated monthly repayment amount
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <TrendingUp size={19} className="text-orange-500" />
            Total Interest
          </div>

          <p className="mt-3 break-words text-xl font-bold text-slate-900 sm:text-2xl">
            {formatCurrency(result.totalInterest)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Wallet size={19} className="text-emerald-600" />
            Total Payment
          </div>

          <p className="mt-3 break-words text-xl font-bold text-slate-900 sm:text-2xl">
            {formatCurrency(result.totalPayment)}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-blue-900">
          <IndianRupee size={17} />
          Loan Breakdown
        </div>

        <div className="mt-3 flex justify-between gap-3 text-sm">
          <span className="text-slate-600">Principal Amount</span>
          <span className="text-right font-semibold text-slate-900">
            {formatCurrency(principal)}
          </span>
        </div>

        <div className="mt-2 flex justify-between gap-3 text-sm">
          <span className="text-slate-600">Interest Amount</span>
          <span className="text-right font-semibold text-slate-900">
            {formatCurrency(result.totalInterest)}
          </span>
        </div>
      </div>
    </div>
  );
}
