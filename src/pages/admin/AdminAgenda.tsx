import { useState } from "react";
import { Plus } from "lucide-react";

export default function AdminAgenda() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full max-w-4xl mx-auto h-full flex flex-col pt-2">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold tracking-tight">Agenda Diária</h2>
        <button className="flex items-center gap-1 bg-white text-black px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-zinc-200 transition-colors">
          <Plus size={14} /> Novo
        </button>
      </div>

      <div className="flex-1 glass rounded-[32px] border apple-border overflow-hidden flex flex-col shadow-2xl">
        <div className="flex border-b apple-border bg-black">
          <div className="w-16 sm:w-24 p-3 sm:p-4 text-[10px] text-zinc-500 font-bold uppercase tracking-widest flex items-center justify-center">Hora</div>
          <div className="flex-1 p-3 sm:p-4 text-[10px] text-zinc-500 font-bold uppercase border-l apple-border tracking-widest flex items-center bg-[#1c1c1e]/50">Hoje, 22 Abril</div>
        </div>
        
        <div className="flex-1 overflow-y-auto scroll-hide bg-[#1c1c1e]/20">
          {/* 09:00 Slot */}
          <div className="flex min-h-[5rem] group hover:bg-white/5 transition-colors border-b apple-border">
            <div className="w-16 sm:w-24 p-3 text-xs text-zinc-500 font-medium border-r apple-border text-center flex items-start justify-center pt-4">09:00</div>
            <div className="flex-1 p-2 flex flex-col gap-1">
              <div className="bg-blue-600/20 border border-blue-500/30 rounded-xl p-3 flex justify-between items-center w-full max-w-md shadow-sm">
                <div>
                  <p className="text-xs font-bold text-white mb-0.5">João Pedro</p>
                  <p className="text-[10px] text-blue-200/70">Corte Clássico</p>
                </div>
                <span className="text-[9px] bg-blue-500/20 text-blue-300 px-2 py-1 rounded font-semibold tracking-wider">09:00 - 09:30</span>
              </div>
            </div>
          </div>

          {/* 10:00 Slot */}
          <div className="flex min-h-[5rem] group hover:bg-white/5 transition-colors border-b apple-border relative">
            <div className="w-16 sm:w-24 p-3 text-xs text-zinc-500 font-medium border-r apple-border text-center flex items-start justify-center pt-4">10:00</div>
            <div className="flex-1 p-2 flex flex-col gap-1 justify-center">
              <div className="opacity-0 group-hover:opacity-100 flex items-center gap-2 text-zinc-500 text-[10px] transition-opacity cursor-pointer w-full">
                 <div className="h-px bg-white/10 flex-1"></div>
                 <Plus size={12} /> Adicionar
                 <div className="h-px bg-white/10 flex-1"></div>
              </div>
            </div>
          </div>
          
          {/* 11:00 Slots */}
          <div className="flex min-h-[5rem] group hover:bg-white/5 transition-colors border-b apple-border">
            <div className="w-16 sm:w-24 p-3 text-xs text-zinc-500 font-medium border-r apple-border text-center flex items-start justify-center pt-4">11:00</div>
            <div className="flex-1 p-2 flex flex-col sm:flex-row gap-2">
              <div className="bg-emerald-600/20 border border-emerald-500/30 rounded-xl p-3 flex justify-between items-center sm:flex-1 shadow-sm">
                <div>
                  <p className="text-xs font-bold text-white mb-0.5">Marcelo</p>
                  <p className="text-[10px] text-emerald-200/70">Barba Desenhada</p>
                </div>
              </div>
              <div className="bg-blue-600/20 border border-blue-500/30 rounded-xl p-3 flex justify-between items-center sm:flex-1 shadow-sm">
                <div>
                  <p className="text-xs font-bold text-white mb-0.5">Felipe</p>
                  <p className="text-[10px] text-blue-200/70">Cabelo + Barba</p>
                </div>
              </div>
            </div>
          </div>

          {/* 12:00 Slot */}
          <div className="flex min-h-[5rem] group hover:bg-white/5 transition-colors border-b apple-border">
            <div className="w-16 sm:w-24 p-3 text-xs text-zinc-500 font-medium border-r apple-border text-center flex items-start justify-center pt-4">12:00</div>
            <div className="flex-1 p-2 flex items-center justify-center">
              <span className="text-[10px] text-zinc-600 font-medium uppercase tracking-widest border border-white/5 px-4 py-1.5 rounded-full bg-black/50">Horário de Almoço</span>
            </div>
          </div>

          {/* 13:00 Slot */}
          <div className="flex min-h-[5rem] group hover:bg-white/5 transition-colors border-b apple-border">
            <div className="w-16 sm:w-24 p-3 text-xs text-zinc-500 font-medium border-r apple-border text-center flex items-start justify-center pt-4">13:00</div>
            <div className="flex-1 p-2"></div>
          </div>

          {/* 14:00 Slot */}
          <div className="flex min-h-[5rem] group hover:bg-white/5 transition-colors border-b apple-border">
            <div className="w-16 sm:w-24 p-3 text-xs text-zinc-500 font-medium border-r apple-border text-center flex items-start justify-center pt-4">14:00</div>
            <div className="flex-1 p-2 flex flex-col gap-1">
              <div className="bg-purple-600/20 border border-purple-500/30 rounded-xl p-3 flex justify-between items-center w-full max-w-md shadow-sm">
                <div>
                  <p className="text-xs font-bold text-white mb-0.5">Bruno G.</p>
                  <p className="text-[10px] text-purple-200/70">Degradê</p>
                </div>
                <span className="text-[9px] bg-purple-500/20 text-purple-300 px-2 py-1 rounded font-semibold tracking-wider">14:00 - 14:45</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
