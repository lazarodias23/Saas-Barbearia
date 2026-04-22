import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Phone, User, ArrowLeft, Loader2 } from "lucide-react";
import { motion } from "motion/react";

export default function ClientRegister() {
  const navigate = useNavigate();
  const [loadingLoc, setLoadingLoc] = useState(false);
  const [locFound, setLocFound] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const handleGetLocation = () => {
    setLoadingLoc(true);
    // Simulate real geolocation logic
    setTimeout(() => {
      setFormData(prev => ({ ...prev, address: "Avenida Paulista, 1578 - Bela Vista, São Paulo - SP" }));
      setLocFound(true);
      setLoadingLoc(false);
    }, 1500);
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.address) {
      navigate('/client/explore', { state: { user: formData } });
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#0a0a0c] text-white flex flex-col pt-12 px-6">
      <Link to="/role" className="w-10 h-10 rounded-full bg-white/5 border apple-border flex items-center justify-center text-zinc-400 hover:text-white transition-colors mb-8 shrink-0">
        <ArrowLeft size={20} />
      </Link>

      <div className="flex-1 w-full max-w-md mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Seus dados</h1>
          <p className="text-zinc-400">Preencha rapidamente para encontrarmos barbearias perfeitas perto de você.</p>
        </div>

        <form onSubmit={handleContinue} className="space-y-5">
           <div className="space-y-4">
             <div className="relative">
               <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
               <input 
                 required
                 type="text" 
                 placeholder="Seu nome completo" 
                 value={formData.name}
                 onChange={e => setFormData({...formData, name: e.target.value})}
                 className="w-full bg-[#1c1c1e] border apple-border rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-600 font-medium"
               />
             </div>
             
             <div className="relative">
               <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
               <input 
                 required
                 type="tel" 
                 placeholder="Seu Whatsapp (11) 99999-9999" 
                 value={formData.phone}
                 onChange={e => setFormData({...formData, phone: e.target.value})}
                 className="w-full bg-[#1c1c1e] border apple-border rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-600 font-medium"
               />
             </div>
           </div>

           <div className="pt-4">
             <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-3 px-1">Sua Localização</label>
             <div className="mb-3">
               <div className="relative">
                 <MapPin size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 ${locFound ? 'text-blue-400' : 'text-zinc-500'}`} />
                 <input 
                   required
                   type="text" 
                   placeholder="Digite seu CEP ou endereço" 
                   value={formData.address}
                   readOnly={locFound}
                   onChange={e => setFormData({...formData, address: e.target.value})}
                   className={`w-full bg-[#1c1c1e] border apple-border rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-600 text-sm ${locFound ? 'text-blue-100 border-blue-500/30 bg-blue-500/5' : ''}`}
                 />
               </div>
               <button 
                 type="button" 
                 onClick={handleGetLocation}
                 disabled={loadingLoc}
                 className="mt-3 flex items-center justify-center gap-2 w-full glass apple-border py-4 rounded-2xl text-blue-400 text-sm font-bold hover:bg-white/5 transition-colors"
               >
                 {loadingLoc ? <Loader2 size={18} className="animate-spin" /> : 
                  locFound ? <span className="text-white">Atualizar Localização Automática</span> : <><MapPin size={18} /> Usar Localização Atual</>}
               </button>
             </div>
           </div>

           <div className="pt-8">
             <button 
               type="submit" 
               className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-blue-500/20 text-lg"
             >
               Encontrar Barbearias
             </button>
           </div>
        </form>
      </div>
    </div>
  );
}
