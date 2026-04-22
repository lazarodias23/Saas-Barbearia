import { Users, Search, Phone } from "lucide-react";

export default function AdminClients() {
  const clients = [
    { name: "João Pedro Silva", phone: "(11) 98765-4321", visits: 12, lastVisit: "Hoje", revenue: "R$ 540" },
    { name: "Marcelo Costa", phone: "(11) 91234-5678", visits: 5, lastVisit: "Há 12 dias", revenue: "R$ 225" },
    { name: "Bruno Gagliasso", phone: "(21) 99999-8888", visits: 24, lastVisit: "Há 3 dias", revenue: "R$ 1.080" },
    { name: "Carlos Augusto", phone: "(11) 97777-6666", visits: 1, lastVisit: "Há 45 dias", revenue: "R$ 45" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div>
          <div className="w-12 h-12 bg-teal-500/20 text-teal-400 rounded-2xl flex items-center justify-center mb-4 border border-teal-500/20">
            <Users size={24} />
          </div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Cartela de Clientes</h2>
          <p className="text-zinc-400">Gerencie e analise o comportamento da sua clientela.</p>
        </div>
        <div className="relative w-full sm:w-64">
           <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
           <input type="text" placeholder="Buscar cliente..." className="w-full bg-[#1c1c1e] border apple-border rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-teal-500" />
        </div>
      </div>

      <div className="glass rounded-[24px] border apple-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b apple-border">
                <th className="p-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest whitespace-nowrap">Cliente</th>
                <th className="p-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest whitespace-nowrap">Contato</th>
                <th className="p-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest whitespace-nowrap text-center">Visitas</th>
                <th className="p-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest whitespace-nowrap">Último Agendamento</th>
                <th className="p-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest whitespace-nowrap text-right">Gasto T.</th>
              </tr>
            </thead>
            <tbody>
               {clients.map((c, i) => (
                 <tr key={i} className="border-b apple-border last:border-0 hover:bg-white/5 transition-colors">
                   <td className="p-4">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-teal-500/30 to-blue-500/30 flex items-center justify-center">
                         <span className="text-xs font-bold text-white">{c.name.charAt(0)}</span>
                       </div>
                       <span className="font-semibold text-sm">{c.name}</span>
                     </div>
                   </td>
                   <td className="p-4">
                     <div className="flex items-center gap-2 text-zinc-400 text-xs">
                        <Phone size={12} className="text-zinc-500" />
                        {c.phone}
                     </div>
                   </td>
                   <td className="p-4 text-center">
                     <span className="bg-white/10 px-2 py-1 rounded text-xs font-medium">{c.visits}</span>
                   </td>
                   <td className="p-4">
                     <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase tracking-widest ${
                       c.lastVisit === 'Hoje' ? 'bg-teal-500/20 text-teal-400' : 'bg-white/5 text-zinc-400'
                     }`}>
                       {c.lastVisit}
                     </span>
                   </td>
                   <td className="p-4 text-right">
                     <span className="font-mono text-sm text-zinc-300">{c.revenue}</span>
                   </td>
                 </tr>
               ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
