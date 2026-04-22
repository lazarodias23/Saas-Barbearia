import { useState } from "react";
import { X, Calendar, Clock, User, Phone, Check } from "lucide-react";

interface AdminAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminAppointmentModal({ isOpen, onClose }: AdminAppointmentModalProps) {
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    clientName: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setStep(1);
      setFormData({ clientName: "", phone: "", service: "", date: "", time: "" });
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass w-full max-w-md rounded-[32px] border apple-border p-6 sm:p-8 shadow-2xl relative">
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {success ? (
          <div className="flex flex-col items-center justify-center py-10 animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mb-4 border border-blue-500/20">
              <Check size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Agendado com sucesso!</h3>
            <p className="text-sm text-zinc-400 text-center">O horário foi automaticamente bloqueado na sua agenda.</p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-white tracking-tight mb-1">Novo Agendamento</h2>
            <p className="text-sm text-zinc-400 mb-6">Bloqueie horários informando o cliente (opcional).</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
               {/* Informações do Cliente */}
               <div className="space-y-3">
                 <div className="relative">
                   <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                   <input 
                     type="text" 
                     placeholder="Nome do Cliente (ex: Visitante)" 
                     value={formData.clientName}
                     onChange={e => setFormData({...formData, clientName: e.target.value})}
                     className="w-full bg-[#1c1c1e] border apple-border rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-600"
                   />
                 </div>
                 
                 <div className="relative">
                   <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                   <input 
                     type="tel" 
                     placeholder="Whatsapp / Telefone (Opcional)" 
                     value={formData.phone}
                     onChange={e => setFormData({...formData, phone: e.target.value})}
                     className="w-full bg-[#1c1c1e] border apple-border rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-600"
                   />
                 </div>
               </div>

               {/* Serviço */}
               <div className="pt-2">
                 <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2 px-1">Selecione o Serviço</label>
                 <select 
                   required
                   value={formData.service}
                   onChange={e => setFormData({...formData, service: e.target.value})}
                   className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all appearance-none"
                 >
                   <option value="" disabled className="text-zinc-500">Escolher Serviço...</option>
                   <option value="corte">Corte Clássico - R$ 45,00</option>
                   <option value="degrade">Degradê - R$ 50,00</option>
                   <option value="barba">Barba Desenhada - R$ 35,00</option>
                   <option value="combo">Combo Cabelo + Barba - R$ 80,00</option>
                 </select>
               </div>

               {/* Data e Hora */}
               <div className="flex gap-3 pt-2">
                 <div className="flex-1 relative">
                   <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2 px-1">Data</label>
                   <div className="relative">
                     <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                     <input 
                       required
                       type="date"
                       value={formData.date}
                       onChange={e => setFormData({...formData, date: e.target.value})}
                       className="w-full bg-[#1c1c1e] border apple-border rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full"
                     />
                   </div>
                 </div>
                 <div className="flex-1 relative">
                   <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-2 px-1">Hora</label>
                   <div className="relative">
                     <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                     <input 
                       required
                       type="time" 
                       value={formData.time}
                       onChange={e => setFormData({...formData, time: e.target.value})}
                       className="w-full bg-[#1c1c1e] border apple-border rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full"
                     />
                   </div>
                 </div>
               </div>

               <div className="pt-6">
                 <button 
                   type="submit" 
                   className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-xl transition-colors shadow-lg shadow-blue-500/20"
                 >
                   Confirmar Agendamento
                 </button>
               </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
