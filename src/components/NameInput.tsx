import React, { useState, useRef, useMemo } from 'react';
import Papa from 'papaparse';
import { Upload, UserPlus, Trash2, FileText, Beaker, UserMinus, AlertCircle } from 'lucide-react';
import { Person } from '../types';
import { cn } from '../lib/utils';

interface NameInputProps {
  onNamesUpdate: (names: Person[]) => void;
  currentNames: Person[];
}

const MOCK_NAMES = [
  '陳小明', '林美玲', '張大衛', '王曉華', '李建國', 
  '黃詩涵', '趙子龍', '孫悟空', '周杰倫', '蔡依林',
  '劉德華', '郭富城', '黎明', '張學友', '林青霞',
  '王祖賢', '鍾楚紅', '張曼玉', '梁朝偉', '周星馳'
];

export default function NameInput({ onNamesUpdate, currentNames }: NameInputProps) {
  const [textInput, setTextInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Detect duplicates
  const duplicateNames = useMemo(() => {
    const counts = new Map<string, number>();
    currentNames.forEach(p => {
      counts.set(p.name, (counts.get(p.name) || 0) + 1);
    });
    return new Set([...counts.entries()].filter(([_, count]) => count > 1).map(([name]) => name));
  }, [currentNames]);

  const handleAddFromText = () => {
    const lines = textInput.split('\n').map(l => l.trim()).filter(l => l !== '');
    const newPeople: Person[] = lines.map(name => ({
      id: Math.random().toString(36).substr(2, 9),
      name
    }));
    onNamesUpdate([...currentNames, ...newPeople]);
    setTextInput('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      complete: (results) => {
        const names: string[] = results.data
          .flat()
          .map((n: any) => String(n).trim())
          .filter(n => n !== '' && n !== 'name' && n !== '姓名');
        
        const newPeople: Person[] = names.map(name => ({
          id: Math.random().toString(36).substr(2, 9),
          name
        }));
        onNamesUpdate([...currentNames, ...newPeople]);
      },
      header: false,
      skipEmptyLines: true
    });
  };

  const loadMockData = () => {
    const newPeople: Person[] = MOCK_NAMES.map(name => ({
      id: Math.random().toString(36).substr(2, 9),
      name
    }));
    onNamesUpdate([...currentNames, ...newPeople]);
  };

  const removeDuplicates = () => {
    const seen = new Set<string>();
    const uniquePeople = currentNames.filter(p => {
      if (seen.has(p.name)) return false;
      seen.add(p.name);
      return true;
    });
    onNamesUpdate(uniquePeople);
  };

  const clearAll = () => {
    if (confirm('確定要清除所有名單嗎？')) {
      onNamesUpdate([]);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4">
      <div className="flex justify-end">
        <button
          onClick={loadMockData}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors text-sm font-semibold border border-indigo-100"
        >
          <Beaker className="w-4 h-4" /> 載入模擬名單
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Manual Input */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <UserPlus className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold">手動輸入姓名</h2>
          </div>
          <textarea
            className="w-full h-48 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
            placeholder="每行一個姓名..."
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
          />
          <button
            onClick={handleAddFromText}
            disabled={!textInput.trim()}
            className="mt-4 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            加入名單
          </button>
        </div>

        {/* File Upload */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-semibold">上傳 CSV 檔案</h2>
          </div>
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-8 hover:border-emerald-400 hover:bg-emerald-50 cursor-pointer transition-all group"
          >
            <Upload className="w-10 h-10 text-slate-400 group-hover:text-emerald-500 mb-2" />
            <p className="text-sm text-slate-500 text-center">
              點擊或拖拽 CSV 檔案至此<br />
              <span className="text-xs opacity-70">(第一列可為姓名或直接開始)</span>
            </p>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".csv"
              className="hidden"
            />
          </div>
        </div>
      </div>

      {/* List Display */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-600">目前名單 ({currentNames.length} 人)</span>
            {duplicateNames.size > 0 && (
              <div className="flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold border border-red-100">
                <AlertCircle className="w-3 h-3" />
                發現 {duplicateNames.size} 個重複姓名
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            {duplicateNames.size > 0 && (
              <button
                onClick={removeDuplicates}
                className="text-xs text-amber-600 hover:text-amber-700 flex items-center gap-1 font-bold bg-amber-50 px-3 py-1 rounded-lg border border-amber-100"
              >
                <UserMinus className="w-3 h-3" /> 移除重複
              </button>
            )}
            {currentNames.length > 0 && (
              <button
                onClick={clearAll}
                className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 font-medium"
              >
                <Trash2 className="w-3 h-3" /> 清除全部
              </button>
            )}
          </div>
        </div>
        <div className="max-h-64 overflow-y-auto p-4">
          {currentNames.length === 0 ? (
            <p className="text-center text-slate-400 py-8 italic">尚未加入任何姓名</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {currentNames.map((person) => (
                <div 
                  key={person.id}
                  className={cn(
                    "px-3 py-1 rounded-full text-sm flex items-center gap-2 group transition-all",
                    duplicateNames.has(person.name) 
                      ? "bg-red-50 text-red-700 border border-red-200 ring-1 ring-red-100" 
                      : "bg-slate-100 text-slate-700 border border-transparent"
                  )}
                >
                  {person.name}
                  {duplicateNames.has(person.name) && <span className="text-[10px] bg-red-200 text-red-800 px-1 rounded">重</span>}
                  <button 
                    onClick={() => onNamesUpdate(currentNames.filter(p => p.id !== person.id))}
                    className="text-slate-400 hover:text-red-500"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
