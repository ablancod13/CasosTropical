import React from 'react';
import { LabValue } from '../types';
import { Beaker, TrendingUp, TrendingDown } from 'lucide-react';

interface LabTableProps {
  labs: LabValue[];
}

export const LabTable: React.FC<LabTableProps> = ({ labs }) => {
  if (!labs || labs.length === 0) return null;

  return (
    <div className="border border-slate-200/80 rounded-xl overflow-hidden shadow-xs bg-white">
      <div className="bg-slate-50 border-b border-slate-200/80 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Beaker className="w-4 h-4 text-slate-500" />
          <h4 className="text-xs font-semibold text-slate-700 tracking-wider uppercase font-mono">PANEL DE LABORATORIO</h4>
        </div>
        <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded font-mono font-medium">Urgencias / Sangre</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200/80 text-[10px] text-slate-500 font-mono tracking-widest uppercase">
              <th className="py-2.5 px-4 font-semibold">Parámetro</th>
              <th className="py-2.5 px-3 font-semibold text-right">Resultado</th>
              <th className="py-2.5 px-3 font-semibold text-center">Unidad</th>
              <th className="py-2.5 px-3 font-semibold text-center">Alerta</th>
              <th className="py-2.5 px-4 font-semibold text-right">Rango de Referencia</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {labs.map((lab, i) => {
              const isHigh = lab.status === 'high';
              const isLow = lab.status === 'low';
              
              return (
                <tr key={i} className={`hover:bg-slate-50/50 transition-colors ${isHigh || isLow ? 'bg-amber-50/10' : ''}`}>
                  <td className="py-2.5 px-4 font-medium text-slate-700">{lab.name}</td>
                  <td className={`py-2.5 px-3 text-right font-mono font-semibold ${
                    isHigh ? 'text-rose-600 font-bold' : isLow ? 'text-amber-600 font-bold' : 'text-slate-900'
                  }`}>
                    {lab.value}
                  </td>
                  <td className="py-2.5 px-3 text-center text-slate-400 font-mono font-medium text-[11px]">{lab.unit}</td>
                  <td className="py-2.5 px-3 text-center">
                    {isHigh ? (
                      <span className="inline-flex items-center gap-0.5 bg-rose-50 border border-rose-100 text-rose-700 text-[10px] font-bold px-1.5 py-0.5 rounded-sm font-mono animate-pulse">
                        <TrendingUp className="w-2.5 h-2.5" /> H
                      </span>
                    ) : isLow ? (
                      <span className="inline-flex items-center gap-0.5 bg-amber-50 border border-amber-100 text-amber-700 text-[10px] font-bold px-1.5 py-0.5 rounded-sm font-mono">
                        <TrendingDown className="w-2.5 h-2.5" /> L
                      </span>
                    ) : (
                      <span className="text-slate-300 text-[10px] font-mono font-medium">-</span>
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-right text-slate-400 font-mono text-[11px]">{lab.referenceRange}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
