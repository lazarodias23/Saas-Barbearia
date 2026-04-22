import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ChevronLeft, Upload, CheckCircle2, Building, Scissors, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RegisterBusinessPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // Step 1
  const [formData, setFormData] = useState({
    fullName: "",
    businessName: "",
    phone: "",
    email: "",
    address: ""
  });

  // Step 2
  const [services, setServices] = useState([
    { id: 1, name: "Corte Masculino", price: "45", duration: "30" },
    { id: 2, name: "Barba", price: "35", duration: "30" }
  ]);

  // Step 3
  const [hours, setHours] = useState([
    { day: "Segunda", active: true, start: "09:00", end: "18:00" },
    { day: "Terça", active: true, start: "09:00", end: "18:00" },
    { day: "Quarta", active: true, start: "09:00", end: "18:00" },
    { day: "Quinta", active: true, start: "09:00", end: "18:00" },
    { day: "Sexta", active: true, start: "09:00", end: "19:00" },
    { day: "Sábado", active: true, start: "09:00", end: "17:00" },
    { day: "Domingo", active: false, start: "09:00", end: "13:00" },
  ]);

  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));
  const finishRegistration = () => navigate("/admin");

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white flex flex-col items-center justify-center p-4">
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-2xl relative z-10 my-8">
        {/* Progress header */}
        <div className="flex items-center justify-between mb-8 px-4">
          <button 
            onClick={step > 1 ? handleBack : () => navigate("/")} 
            className="w-10 h-10 rounded-full bg-white/5 border apple-border flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {[1, 2, 3].map(i => (
              <div 
                key={i} 
                className={cn("w-12 h-1.5 rounded-full transition-all duration-300", step >= i ? "bg-blue-500" : "bg-white/10")}
              />
            ))}
          </div>
          <div className="w-10 h-10" /> {/* Spacer */}
        </div>

        <div className="glass rounded-[32px] p-6 sm:p-10 border apple-border shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mb-4 border border-blue-500/20">
                    <Building size={24} />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight mb-2">Sua Barbearia</h2>
                  <p className="text-zinc-400">Preencha os dados básicos do seu negócio.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Image Uploads */}
                  <div className="flex flex-row sm:flex-col gap-4 shrink-0">
                    <div className="w-20 h-20 bg-[#1c1c1e] rounded-full border border-dashed border-white/20 flex flex-col items-center justify-center text-zinc-500 hover:text-white hover:border-white/50 transition-colors cursor-pointer relative overflow-hidden group shrink-0 shadow-lg">
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <Upload size={18} className="mb-1" />
                      <span className="text-[9px] font-medium uppercase tracking-widest">Logo</span>
                    </div>
                    <div className="flex-1 sm:w-48 h-20 bg-[#1c1c1e] rounded-2xl border border-dashed border-white/20 flex flex-row sm:flex-col items-center justify-center gap-2 text-zinc-500 hover:text-white hover:border-white/50 transition-colors cursor-pointer relative overflow-hidden group shadow-lg">
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <Upload size={18} />
                      <span className="text-[10px] font-medium uppercase tracking-widest">Capa da Barbearia</span>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="flex-1 space-y-4">
                    <div>
                      <label className="text-xs font-medium text-zinc-400 ml-1 mb-1 block">Nome Completo</label>
                      <input type="text" className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" placeholder="Seu nome" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-zinc-400 ml-1 mb-1 block">Nome da Barbearia</label>
                      <input type="text" className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" placeholder="Ex: Barber Shop Classic" value={formData.businessName} onChange={e => setFormData({...formData, businessName: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium text-zinc-400 ml-1 mb-1 block">Telefone</label>
                        <input type="tel" className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" placeholder="(11) 99999-9999" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-zinc-400 ml-1 mb-1 block">E-mail</label>
                        <input type="email" className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" placeholder="contato@..." value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-zinc-400 ml-1 mb-1 block">Endereço Completo</label>
                      <input type="text" className="w-full bg-[#1c1c1e] border apple-border rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" placeholder="Rua, Número, Bairro, Cidade - Estado" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center mb-4 border border-indigo-500/20">
                      <Scissors size={24} />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight mb-2">Serviços</h2>
                    <p className="text-zinc-400">Quais serviços você oferece?</p>
                  </div>
                  <button 
                    onClick={() => {
                      setServices([...services, { id: Date.now(), name: "", price: "", duration: "" }]);
                    }}
                    className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-indigo-400 font-medium text-xs sm:text-sm hover:text-indigo-300 transition-colors bg-indigo-500/10 px-3 py-2 rounded-xl"
                  >
                    <span className="text-lg leading-none">+</span> <span className="hidden sm:inline">Adicionar Serviço</span><span className="sm:hidden">Novo</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {services.map((s, idx) => (
                    <div key={s.id} className="bg-[#1c1c1e] border apple-border rounded-2xl p-4 flex flex-col sm:flex-row gap-4 sm:items-center">
                      <div className="flex-1 border-b sm:border-b-0 sm:border-r border-white/5 sm:pr-4 pb-3 sm:pb-0">
                        <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">Nome do Serviço</label>
                        <input type="text" value={s.name} placeholder="Ex: Degradê, Barba Terapia..." onChange={e => {
                          const newS = [...services];
                          newS[idx].name = e.target.value;
                          setServices(newS);
                        }} className="w-full bg-transparent border-none text-white focus:outline-none font-medium placeholder:text-zinc-700" />
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 sm:w-28 pl-1">
                          <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">Preço</label>
                          <div className="flex items-center text-zinc-400 focus-within:text-white transition-colors bg-black/50 px-3 py-2 rounded-lg border border-white/5">
                            <span className="text-xs mr-2 font-medium">R$</span>
                            <input type="text" value={s.price} placeholder="45,00" onChange={e => {
                              const newS = [...services];
                              newS[idx].price = e.target.value;
                              setServices(newS);
                            }} className="w-full bg-transparent border-none text-white focus:outline-none" />
                          </div>
                        </div>
                        <div className="flex-1 sm:w-28 pl-1">
                          <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">Tempo</label>
                          <div className="flex items-center text-zinc-400 focus-within:text-white transition-colors bg-black/50 px-3 py-2 rounded-lg border border-white/5">
                            <input type="text" value={s.duration} placeholder="30" onChange={e => {
                              const newS = [...services];
                              newS[idx].duration = e.target.value;
                              setServices(newS);
                            }} className="w-full bg-transparent border-none text-white focus:outline-none text-center" />
                            <span className="text-xs font-medium ml-1">min</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <div className="w-12 h-12 bg-teal-500/20 text-teal-400 rounded-2xl flex items-center justify-center mb-4 border border-teal-500/20">
                    <Clock size={24} />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight mb-2">Horários</h2>
                  <p className="text-zinc-400">Configure seu expediente comercial.</p>
                </div>

                <div className="flex flex-col gap-2">
                  {hours.map((h, i) => (
                    <div key={h.day} className="flex items-center justify-between p-3 bg-[#1c1c1e] rounded-xl border apple-border">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => {
                            const newH = [...hours];
                            newH[i].active = !newH[i].active;
                            setHours(newH);
                          }}
                          className={cn("w-5 h-5 rounded-full border flex items-center justify-center transition-colors", h.active ? "bg-teal-500 border-teal-500 text-white" : "border-zinc-500")}
                        >
                          {h.active && <CheckCircle2 size={12} strokeWidth={3} />}
                        </button>
                        <span className={cn("text-sm font-medium", !h.active && "text-zinc-500")}>{h.day}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <select 
                          className={cn("bg-black border apple-border rounded-lg px-2 py-1.5 text-xs focus:outline-none", !h.active && "opacity-50 pointer-events-none")}
                          value={h.start}
                          onChange={e => {
                            const newH = [...hours];
                            newH[i].start = e.target.value;
                            setHours(newH);
                          }}
                        >
                          <option>08:00</option>
                          <option>09:00</option>
                          <option>10:00</option>
                        </select>
                        <span className="text-zinc-500 text-xs">às</span>
                        <select 
                          className={cn("bg-black border apple-border rounded-lg px-2 py-1.5 text-xs focus:outline-none", !h.active && "opacity-50 pointer-events-none")}
                          value={h.end}
                          onChange={e => {
                            const newH = [...hours];
                            newH[i].end = e.target.value;
                            setHours(newH);
                          }}
                        >
                          <option>17:00</option>
                          <option>18:00</option>
                          <option>19:00</option>
                          <option>20:00</option>
                          <option>21:00</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="w-24 h-24 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Tudo Pronto!</h2>
                <p className="text-zinc-400 mb-8 max-w-sm mx-auto">Sua barbearia está configurada. Você já pode enviar o link de agendamento para seus clientes.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t apple-border">
            <button 
              onClick={step === 4 ? finishRegistration : handleNext} 
              className="ios-btn bg-white text-black py-4 active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              {step === 3 ? "Finalizar Cadastro" : step === 4 ? "Acessar Dashboard" : "Continuar"}
              {step !== 4 && <ChevronRight size={18} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
