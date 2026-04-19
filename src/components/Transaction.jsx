import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { Trash2 } from 'lucide-react';

const Transaction = ({ transaction }) => {
  const { deleteTransaction } = useContext(GlobalContext);

  const sign = transaction.amount < 0 ? '-' : '+';
  const colorClass = transaction.amount < 0 ? 'from-rose-500/20' : 'from-emerald-500/20';
  const borderClass = transaction.amount < 0 ? 'border-rose-500/30' : 'border-emerald-500/30';
  const dateStr = transaction.date ? new Date(transaction.date).toLocaleDateString() : '';

  return (
    <li className={`group relative backdrop-blur-md bg-white/5 flex justify-between items-center p-4 rounded-2xl border ${borderClass} bg-gradient-to-r ${colorClass} to-transparent transition-all hover:scale-[1.02] hover:bg-white/10 active:scale-[0.98] shadow-lg`}>
      <div className="flex flex-col">
        <span className="font-bold text-white leading-tight tracking-tight">{transaction.text}</span>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-[9px] uppercase font-black px-2 py-0.5 bg-white/10 text-white/60 rounded-full tracking-wider">
            {transaction.category || 'Uncategorized'}
          </span>
          <span className="text-[10px] text-white/40 font-bold">{dateStr}</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className={`font-black text-lg ${transaction.amount < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
          {sign}${Math.abs(transaction.amount)}
        </span>
        <button
          onClick={() => deleteTransaction(transaction.id)}
          aria-label="Delete transaction"
          className="text-white/20 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100 p-1 hover:bg-rose-500/10 rounded-lg"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </li>
  );
};

export default Transaction;
