import { useState } from "react";
import { Scissors, Search, Plus, MoreHorizontal } from "lucide-react";

export default function AdminServices() {
  const [services, setServices] = useState([
    { id: 1, name: "Corte Clássico", price: "45,00", duration: "30" },
    { id: 2, name: "Degradê", price: "50,00", duration: "45" },
    { id: 3, name: "Barba Desenhada", price: "35,00", duration: "30" },
    { id: 4, name: "Cabelo + Barba", price: "75,00", duration: "60" },
    { id: 5, name: "Sobrancelha", price: "15,00", duration: "15" },
  ]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto w-full">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center mb-4 border border-indigo-500/20">
            <Scissors size={24} />
          </div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Serviços</h2>
          <p className="text-zinc-400">Gerencie seu catálogo, preços e tempo base.</p>
        </div>
        <button 
          onClick={() => setServices([...services, { id: Date.now(), name: "", price: "", duration: "" }])}
          className="flex items-center gap-2 bg-indigo-500/10 text-indigo-400 px-4 py-2 rounded-xl font-medium text-sm hover:bg-indigo-500/20 hover:text-indigo-300 transition-colors"
        >
          <Plus size={16} /> <span className="hidden sm:inline">Adicionar Serviço</span><span className="sm:hidden">Novo</span>
        </button>
      </div>

      <div className="space-y-3">
        {services.map((s, idx) => (
          <div key={s.id} className="bg-[#1c1c1e] border apple-border rounded-2xl p-4 flex flex-col sm:flex-row gap-4 sm:items-center shadow-lg transition-all focus-within:ring-1 focus-within:ring-indigo-500/50">
            <div className="flex-1 border-b sm:border-b-0 sm:border-r border-white/5 sm:pr-4 pb-3 sm:pb-0">
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">Nome do Serviço</label>
              <input type="text" value={s.name} placeholder="Nome do Serviço..." onChange={e => {
                const newS = [...services];
                newS[idx].name = e.target.value;
                setServices(newS);
              }} className="w-full bg-transparent border-none text-white focus:outline-none font-medium placeholder:text-zinc-700" />
            </div>
            <div className="flex items-center gap-4">
              <div className="w-24">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">Preço</label>
                <div className="flex items-center text-zinc-400 bg-black/50 px-3 py-2 rounded-lg border border-white/5">
                  <span className="text-xs mr-2 font-medium">R$</span>
                  <input type="text" value={s.price} placeholder="0,00" onChange={e => {
                    const newS = [...services];
                    newS[idx].price = e.target.value;
                    setServices(newS);
                  }} className="w-full bg-transparent border-none text-white focus:outline-none font-medium" />
                </div>
              </div>
              <div className="w-24">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">Tempo</label>
                <div className="flex items-center text-zinc-400 bg-black/50 px-3 py-2 rounded-lg border border-white/5">
                  <input type="text" value={s.duration} placeholder="min" onChange={e => {
                    const newS = [...services];
                    newS[idx].duration = e.target.value;
                    setServices(newS);
                  }} className="w-full bg-transparent border-none text-white focus:outline-none text-center font-medium" />
                  <span className="text-xs font-medium ml-1">m</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
