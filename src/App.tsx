/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Users, Trophy, FileSpreadsheet, Layout } from 'lucide-react';
import NameInput from './components/NameInput';
import LuckyDraw from './components/LuckyDraw';
import AutoGrouping from './components/AutoGrouping';
import { Person, AppTab } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('input');
  const [names, setNames] = useState<Person[]>([]);

  const tabs = [
    { id: 'input', label: '名單來源', icon: FileSpreadsheet, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'draw', label: '獎品抽籤', icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 'group', label: '自動分組', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <Layout className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">HR Smart Tool</h1>
              <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Lucky Draw & Grouping</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AppTab)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                  activeTab === tab.id
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
                )}
              >
                <tab.icon className={cn("w-4 h-4", activeTab === tab.id ? tab.color : "text-slate-400")} />
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-700">{names.length} 人</p>
              <p className="text-[10px] text-slate-400">當前名單人數</p>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <nav className="md:hidden flex items-center justify-around bg-white border-b border-slate-200 p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as AppTab)}
            className={cn(
              "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all",
              activeTab === tab.id ? "text-blue-600" : "text-slate-400"
            )}
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-[10px] font-bold">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto py-8">
        {activeTab === 'input' && (
          <NameInput onNamesUpdate={setNames} currentNames={names} />
        )}
        {activeTab === 'draw' && (
          <LuckyDraw names={names} />
        )}
        {activeTab === 'group' && (
          <AutoGrouping names={names} />
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-400 text-xs border-t border-slate-200 bg-white">
        <p>© 2026 HR Smart Tool. Designed for efficiency.</p>
      </footer>
    </div>
  );
}
