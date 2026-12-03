import { Calculator, ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
            <Calculator size={24} />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              Loan<span className="text-blue-700">Wise</span>
            </h1>
            <p className="text-xs text-slate-500">
              EMI Calculator
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 text-sm font-medium text-slate-600 sm:flex">
          <ShieldCheck size={19} className="text-emerald-600" />
          Simple & Transparent
        </div>
      </div>
    </header>
  );
}
