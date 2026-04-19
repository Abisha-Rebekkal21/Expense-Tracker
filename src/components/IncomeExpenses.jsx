import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

const IncomeExpenses = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map((transaction) => transaction.amount);

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);

  const expense = (
    amounts.filter((item) => item < 0).reduce((acc, item) => (acc += item), 0) *
    -1
  ).toFixed(2);

  return (
    <div className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 flex p-6 mb-8 divide-x divide-white/10 shadow-xl">
      <div className="flex-1 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-1">
          <ArrowUpCircle className="text-emerald-400 w-4 h-4" />
          <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-400/70">Income</h4>
        </div>
        <p className="text-2xl font-black text-emerald-400">+${income}</p>
      </div>
      <div className="flex-1 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-1">
          <ArrowDownCircle className="text-rose-400 w-4 h-4" />
          <h4 className="text-[10px] font-black uppercase tracking-widest text-rose-400/70">Expense</h4>
        </div>
        <p className="text-2xl font-black text-rose-400">-${expense}</p>
      </div>
    </div>
  );
};

export default IncomeExpenses;
