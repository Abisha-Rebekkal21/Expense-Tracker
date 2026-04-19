import React, { useContext, useState } from 'react';
import { GlobalContext } from '../context/GlobalState';
import Transaction from './Transaction';
import Dropdown from './Dropdown';
import { Filter } from 'lucide-react';

const TransactionList = () => {
  const { transactions, categories } = useContext(GlobalContext);
  const [filter, setFilter] = useState('All');

  const filterOptions = ['All', 'Income', 'Expense', ...categories];

  const filteredTransactions = transactions.filter((transaction) => {
    if (filter === 'All') return true;
    if (filter === 'Income') return transaction.amount > 0;
    if (filter === 'Expense') return transaction.amount < 0;
    return transaction.category === filter;
  });

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-3">
        <h3 className="text-xl font-black text-white/90 tracking-tight">History</h3>
        <div className="w-40 flex items-center gap-2">
          <Filter size={14} className="text-indigo-400" />
          <Dropdown 
            options={filterOptions} 
            selected={filter} 
            onSelect={setFilter} 
            placeholder="Filter..."
          />
        </div>
      </div>
      <ul className="space-y-4">
        {filteredTransactions.length === 0 ? (
          <p className="text-center text-slate-500 py-8 italic font-medium">No transactions found</p>
        ) : (
          filteredTransactions.map((transaction) => (
            <Transaction key={transaction.id} transaction={transaction} />
          ))
        )}
      </ul>
    </div>
  );
};

export default TransactionList;
