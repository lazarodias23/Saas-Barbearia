import { Settings, Save } from "lucide-react";
import { useState } from "react";

export default function AdminSettings() {
  const [formData, setFormData] = useState({
    businessName: "Barbearia Premium",
    fullName: "Donato Santos",
    cnpj: "00.000.000/0001-00",
    phone: "(11) 99999-9999",
    email: "contato@barbeariapremium.com",
    address: "Rua das Barbearias, 123",
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto w-full">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="w-12 h-12 bg-zinc-500/20 text-zinc-400 rounded-2xl flex items-center justify-center mb-4 border border-zinc-500/20">
            <Settings size={24} />
          </div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Ajustes</h2>
          <p className="text-zinc-400">Configure as informações da sua empresa.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl font-medium text-sm hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20">
          <Save size={16} /> <span className="hidden sm:inline">Salvar</span>
        </button>
      </div>

      <div className="glass rounded-[32px] p-6 sm:p-10 border apple-border overflow-hidden">
        <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-6">Informações Públicas</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2">Nome da Barbearia</label>
              <input type="text" value={formData.businessName} onChange={e => setFormData({...formData, businessName: e.target.value})} className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500" />
            </div>
            <div>
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2">Nome do Proprietário</label>
              <input type="text" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2">CNPJ / CPF</label>
              <input type="text" value={formData.cnpj} onChange={e => setFormData({...formData, cnpj: e.target.value})} className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500" />
            </div>
            <div>
              <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2">Telefone</label>
              <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500" />
            </div>
          </div>

          <div>
            <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2">E-mail</label>
            <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500" />
          </div>

          <div>
            <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2">Endereço Público</label>
            <input type="text" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
