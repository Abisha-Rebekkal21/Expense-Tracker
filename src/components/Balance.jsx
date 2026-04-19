import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

const Balance = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map((transaction) => transaction.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

  return (
    <div className="text-center mb-8 backdrop-blur-xl bg-white/5 p-6 rounded-3xl border border-white/10 shadow-2xl shadow-indigo-500/10">
      <h4 className="text-xs uppercase tracking-[0.2em] text-indigo-300/70 font-bold mb-1">Total Balance</h4>
      <h1 className="text-5xl font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">${total}</h1>
    </div>
  );
};

export default Balance;
