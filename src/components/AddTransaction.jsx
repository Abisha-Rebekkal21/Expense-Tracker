import React, { useState, useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { PlusCircle } from 'lucide-react';
import Dropdown from './Dropdown';

const AddTransaction = () => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState('expense'); // 'income' or 'expense'

  const { addTransaction, categories } = useContext(GlobalContext);

  const onSubmit = (e) => {
    e.preventDefault();

    if (!text || !amount || !category) return;

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      text,
      amount: type === 'expense' ? -Math.abs(+amount) : Math.abs(+amount),
      category,
      date: new Date().toISOString()
    };

    addTransaction(newTransaction);
    setText('');
    setAmount('');
    setCategory('');
  };

  return (
    <div className="backdrop-blur-xl bg-white/5 p-8 rounded-3xl border border-white/10 shadow-2xl">
      <h3 className="text-xl font-black text-white mb-6 border-b border-white/10 pb-3 tracking-tight">New Transaction</h3>
      
      {/* Type Selector */}
      <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10 mb-6">
        <button
          type="button"
          onClick={() => setType('income')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
            type === 'income' 
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
              : 'text-white/40 hover:text-white/60'
          }`}
        >
          Income
        </button>
        <button
          type="button"
          onClick={() => setType('expense')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
            type === 'expense' 
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' 
              : 'text-white/40 hover:text-white/60'
          }`}
        >
          Expense
        </button>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <label htmlFor="text" className="block text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-1.5 ml-1">
            Description
          </label>
          <input
            id="text"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What was this for?"
            className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
          />
        </div>
        
        <div>
          <label className="block text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-1.5 ml-1">
            Category
          </label>
          <Dropdown 
            options={categories} 
            selected={category} 
            onSelect={setCategory} 
            placeholder="Select category"
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-1.5 ml-1">
            Amount
          </label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
          />
        </div>
        <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black py-4 rounded-2xl hover:from-indigo-500 hover:to-purple-500 transition-all flex items-center justify-center gap-3 shadow-lg shadow-indigo-500/20 active:scale-[0.98] mt-2">
          <PlusCircle size={20} />
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
