import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, LayoutGrid, Shuffle, Download, Copy, Check, FileSpreadsheet } from 'lucide-react';
import Papa from 'papaparse';
import { Person } from '../types';
import { cn } from '../lib/utils';

interface AutoGroupingProps {
  names: Person[];
}

export default function AutoGrouping({ names }: AutoGroupingProps) {
  const [groupSize, setGroupSize] = useState(3);
  const [groups, setGroups] = useState<Person[][]>([]);
  const [copied, setCopied] = useState(false);

  const handleGroup = () => {
    if (names.length === 0) return;
    
    const shuffled = [...names].sort(() => Math.random() - 0.5);
    const result: Person[][] = [];
    
    for (let i = 0; i < shuffled.length; i += groupSize) {
      result.push(shuffled.slice(i, i + groupSize));
    }
    
    setGroups(result);
    setCopied(false);
  };

  const getGroupText = () => {
    return groups.map((group, i) => `第 ${i + 1} 組: ${group.map(p => p.name).join(', ')}`).join('\n');
  };

  const exportCSV = () => {
    const csvData = groups.flatMap((group, i) => 
      group.map(person => ({
        '組別': `第 ${i + 1} 組`,
        '姓名': person.name
      }))
    );
    
    const csv = Papa.unparse(csvData);
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '分組結果.csv';
    a.click();
  };

  const copyToClipboard = () => {
    const content = getGroupText();
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (names.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <Users className="w-16 h-16 mb-4 opacity-20" />
        <p className="text-lg">請先在「名單來源」加入姓名</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">
      {/* Controls */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-blue-600" />
            <h2 className="font-semibold">自動分組</h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">每組人數:</span>
            <input
              type="number"
              min="1"
              max={names.length}
              value={groupSize}
              onChange={(e) => setGroupSize(parseInt(e.target.value) || 1)}
              className="w-16 p-2 bg-slate-50 border border-slate-200 rounded-lg text-center font-bold focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {groups.length > 0 && (
            <>
              <button
                onClick={copyToClipboard}
                className="px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-xl flex items-center gap-2 transition-colors text-xs font-medium"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                {copied ? '已複製' : '複製結果'}
              </button>
              <button
                onClick={exportCSV}
                className="px-3 py-2 text-emerald-600 hover:bg-emerald-50 rounded-xl flex items-center gap-2 transition-colors text-xs font-medium border border-emerald-100"
              >
                <FileSpreadsheet className="w-3 h-3" /> 下載 CSV
              </button>
            </>
          )}
          <button
            onClick={handleGroup}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all active:scale-95"
          >
            <Shuffle className="w-5 h-5" /> 開始分組
          </button>
        </div>
      </div>

      {/* Visualization */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {groups.length === 0 ? (
          <div className="col-span-full py-20 text-center text-slate-400 italic">
            設定人數並點擊「開始分組」
          </div>
        ) : (
          groups.map((group, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group hover:border-blue-300 transition-colors"
            >
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex justify-between items-center group-hover:bg-blue-50 transition-colors">
                <span className="font-bold text-slate-700">第 {i + 1} 組</span>
                <span className="text-xs text-slate-400 font-medium">{group.length} 人</span>
              </div>
              <div className="p-4 space-y-2">
                {group.map((person, idx) => (
                  <div 
                    key={person.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-[10px] flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <span className="text-sm font-medium text-slate-600">{person.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
