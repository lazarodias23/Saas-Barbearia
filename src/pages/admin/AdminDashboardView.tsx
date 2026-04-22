import { useState } from "react";
import { DollarSign, Calendar, Users, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const mockCancellations = [
  { name: "João Silva", time: "10:30", service: "Corte", reason: "Imprevisto", day: "Hoje" },
  { name: "Carlos", time: "14:00", service: "Barba", reason: "Atraso", day: "Hoje" },
];

export default function AdminDashboardView() {
  const [revenueFilter, setRevenueFilter] = useState("month"); // month | day
  const [appointmentsFilter, setAppointmentsFilter] = useState("month");

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold tracking-tight mb-6">Visão Geral</h2>
      
      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Receita */}
        <div className="glass p-5 rounded-3xl border apple-border flex flex-col justify-between overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <DollarSign size={80} />
          </div>
          <div className="relative z-10 flex justify-between items-start mb-6">
            <div>
              <p className="text-zinc-500 text-[10px] uppercase tracking-wider font-bold mb-1">Receita Gerada</p>
              <h3 className="text-3xl font-bold text-white">
                {revenueFilter === "month" ? "R$ 14.850" : "R$ 650"}
              </h3>
            </div>
            <div className="bg-[#1c1c1e] rounded-full flex p-1 border apple-border">
              <button onClick={() => setRevenueFilter("day")} className={cn("text-[10px] px-3 py-1 rounded-full font-medium transition-colors", revenueFilter === "day" ? "bg-white/10 text-white" : "text-zinc-500")}>Dia</button>
              <button onClick={() => setRevenueFilter("month")} className={cn("text-[10px] px-3 py-1 rounded-full font-medium transition-colors", revenueFilter === "month" ? "bg-white/10 text-white" : "text-zinc-500")}>Mês</button>
            </div>
          </div>
          <div className="relative z-10 flex items-center gap-2">
            <div className="flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-0.5 rounded text-[10px] font-bold">
              <ArrowUpRight size={12} /> +12%
            </div>
            <span className="text-[10px] text-zinc-500">em relação ao {revenueFilter === "month" ? "mês passado" : "dia anterior"}</span>
          </div>
        </div>

        {/* Agendamentos */}
        <div className="glass p-5 rounded-3xl border apple-border flex flex-col justify-between overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Calendar size={80} />
          </div>
          <div className="relative z-10 flex justify-between items-start mb-6">
            <div>
              <p className="text-zinc-500 text-[10px] uppercase tracking-wider font-bold mb-1">Agendamentos</p>
              <h3 className="text-3xl font-bold text-white">
                {appointmentsFilter === "month" ? "342" : "18"}
              </h3>
            </div>
            <div className="bg-[#1c1c1e] rounded-full flex p-1 border apple-border">
              <button onClick={() => setAppointmentsFilter("day")} className={cn("text-[10px] px-3 py-1 rounded-full font-medium transition-colors", appointmentsFilter === "day" ? "bg-white/10 text-white" : "text-zinc-500")}>Dia</button>
              <button onClick={() => setAppointmentsFilter("month")} className={cn("text-[10px] px-3 py-1 rounded-full font-medium transition-colors", appointmentsFilter === "month" ? "bg-white/10 text-white" : "text-zinc-500")}>Mês</button>
            </div>
          </div>
          <div className="relative z-10 flex items-center gap-2">
            <div className="flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-0.5 rounded text-[10px] font-bold">
              <ArrowUpRight size={12} /> +5%
            </div>
            <span className="text-[10px] text-zinc-500">agendamentos concluídos</span>
          </div>
        </div>

        {/* Desistências / Churn */}
        <div className="glass p-5 rounded-3xl border border-red-500/20 bg-red-500/5 flex flex-col justify-between overflow-hidden relative">
           <div className="absolute top-0 right-0 p-4 opacity-[0.03] text-red-500">
            <Users size={80} />
          </div>
          <div className="relative z-10 flex justify-between items-start mb-6">
            <div>
              <p className="text-red-400/80 text-[10px] uppercase tracking-wider font-bold mb-1">Desistências (Mês)</p>
              <h3 className="text-3xl font-bold text-red-50">14</h3>
            </div>
          </div>
           <div className="relative z-10 flex items-center gap-2">
            <div className="flex items-center gap-1 text-red-400 bg-red-400/10 px-2 py-0.5 rounded text-[10px] font-bold">
              <ArrowDownRight size={12} /> -2%
            </div>
            <span className="text-[10px] text-zinc-500">retenção em risco</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
         {/* Lista de Desistências */}
         <div className="glass p-6 rounded-2xl border apple-border">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Histórico de Cancelamentos</h3>
              <p className="text-xs text-white/50">Quem desistiu e os motivos</p>
            </div>
          </div>
          <div className="space-y-4">
            {mockCancellations.map((c, i) => (
              <div key={i} className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <div className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center">
                    <Clock size={14} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{c.name}</p>
                    <p className="text-[10px] text-zinc-400">{c.service} ({c.time})</p>
                  </div>
                </div>
                <div className="text-right">
                   <p className="text-[10px] text-red-400 bg-red-400/10 px-2 py-1 rounded font-medium">{c.reason}</p>
                   <p className="text-[9px] text-zinc-500 mt-1">{c.day}</p>
                </div>
              </div>
            ))}
          </div>
         </div>

         {/* Chart Placeholder */}
         <div className="glass p-6 rounded-2xl border apple-border flex flex-col hidden lg:flex">
             <h3 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-6">Gráfico de Receita</h3>
             <div className="flex-1 border-b apple-border border-l flex items-end gap-2 p-4 pt-10">
                {[30, 50, 45, 70, 60, 90, 100].map((h, i) => (
                  <div key={i} className="flex-1 bg-blue-600/50 hover:bg-blue-500 transition-colors rounded-t" style={{ height: `${h}%` }}></div>
                ))}
             </div>
             <div className="flex justify-between mt-2 px-4">
               {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(d => (
                 <span key={d} className="text-[9px] text-zinc-500">{d}</span>
               ))}
             </div>
         </div>
      </div>
    </div>
  );
}
