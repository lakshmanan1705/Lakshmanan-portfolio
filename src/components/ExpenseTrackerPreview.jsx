import React, { useState } from 'react';
import { 
  Wallet, 
  TrendingDown, 
  TrendingUp, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft, 
  PieChart, 
  Plus, 
  Search,
  SlidersHorizontal,
  Check
} from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function ExpenseTrackerPreview() {
  const [activeTab, setActiveTab] = useState('overview');
  const demoData = projects[0].interactiveDemoData;

  return (
    <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-navy-950/90 shadow-2xl">
      {/* Mock Browser/Window Header */}
      <div className="px-4 py-3 bg-navy-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          </div>
          <span className="text-xs font-mono text-slate-400 ml-2 hidden sm:inline">
            ExpenseTracker v1.0 • Flask &amp; Python Backend
          </span>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-navy-950 p-1 rounded-lg border border-slate-800 text-[11px] font-medium">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'overview' 
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('transactions')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'transactions' 
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Transactions
          </button>
          <button
            onClick={() => setActiveTab('accounts')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'accounts' 
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Accounts
          </button>
        </div>
      </div>

      {/* Main Mockup Body */}
      <div className="p-4 sm:p-6 space-y-6">
        
        {activeTab === 'overview' && (
          <>
            {/* Top Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="p-3.5 rounded-xl bg-navy-900 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Total Balance</span>
                  <Wallet className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-lg sm:text-xl font-bold text-white mt-1">
                  {demoData.totalBalance}
                </div>
                <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1 font-mono">
                  <ArrowUpRight className="w-3 h-3" /> Across 2 Accounts
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-navy-900 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Monthly Expenses</span>
                  <TrendingDown className="w-4 h-4 text-rose-400" />
                </div>
                <div className="text-lg sm:text-xl font-bold text-white mt-1">
                  {demoData.monthlyExpense}
                </div>
                <div className="text-[10px] text-slate-400 mt-1 font-mono">
                  Categorized in 5 groups
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-navy-900 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Monthly Inflow</span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-lg sm:text-xl font-bold text-white mt-1">
                  {demoData.monthlyIncome}
                </div>
                <div className="text-[10px] text-emerald-400 mt-1 font-mono">
                  +32% savings rate
                </div>
              </div>
            </div>

            {/* Categorization & Visual Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-navy-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <PieChart className="w-3.5 h-3.5 text-cyan-400" />
                    Spending by Category
                  </span>
                  <span className="text-slate-400 font-mono text-[11px]">This Month</span>
                </div>

                <div className="space-y-2">
                  {demoData.categories.map((cat, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-300">
                        <span>{cat.name}</span>
                        <span className="font-mono text-slate-400">{cat.percentage}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${cat.color} rounded-full`}
                          style={{ width: `${cat.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-navy-900 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-white">Recent Transactions</span>
                  <span className="text-[11px] text-cyan-400 font-mono">Live Ledger</span>
                </div>
                <div className="space-y-2">
                  {demoData.recentTransactions.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-2 rounded-lg bg-navy-950 border border-slate-800/80 text-xs">
                      <div>
                        <p className="font-medium text-slate-200">{item.title}</p>
                        <p className="text-[10px] text-slate-400 font-mono">{item.category} • {item.date}</p>
                      </div>
                      <span className={`font-mono font-bold ${item.type === 'income' ? 'text-emerald-400' : 'text-rose-300'}`}>
                        {item.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'transactions' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">All Transaction Records</span>
              <span className="text-cyan-400 font-mono text-[11px]">Flask Backend Integration</span>
            </div>
            <div className="space-y-2">
              {demoData.recentTransactions.map((tx) => (
                <div key={tx.id} className="p-3 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${tx.type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                      {tx.type === 'income' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{tx.title}</p>
                      <p className="text-xs text-slate-400 font-mono">{tx.category} • {tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-mono font-bold ${tx.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {tx.amount}
                    </p>
                    <span className="text-[10px] text-slate-400 uppercase font-mono">Processed</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'accounts' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Connected Bank Accounts</span>
              <span className="text-cyan-400 font-mono text-[11px]">Multi-Account Management</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {demoData.accounts.map((acc, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-navy-900 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {acc.type}
                    </span>
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">{acc.name}</h5>
                    <p className="text-xs text-slate-400 font-mono">{acc.bank}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-xs text-slate-400">Balance</span>
                    <span className="font-mono font-bold text-cyan-300 text-sm">{acc.balance}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Footer bar with architecture notes */}
      <div className="px-4 py-2.5 bg-navy-900/90 border-t border-slate-800 text-slate-400 text-xs font-mono flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-emerald-400">
          <Check className="w-3.5 h-3.5" />
          Full-Stack Logic: HTML / CSS / JS + Python / Flask
        </span>
        <span className="text-slate-400">Personal Finance Architecture</span>
      </div>
    </div>
  );
}
