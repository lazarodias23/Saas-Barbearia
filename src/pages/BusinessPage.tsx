import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { format, addDays, startOfToday } from "date-fns";
import { ptBR } from "date-fns/locale";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Scissors, Calendar, Clock, Check } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data (since we might not have seeded the DB yet)
const mockBusiness = {
  id: "cl_123",
  name: "Barbearia Premium",
  description: "Cortes modernos e clássicos com a melhor experiência.",
  coverUrl: "https://images.unsplash.com/photo-1549887552-cb1071d3e5ca?q=80&w=1000&auto=format&fit=crop",
  services: [
    { id: "s1", name: "Corte de Cabelo", price: 60, duration: 45, isCombo: false },
    { id: "s2", name: "Barba Completa", price: 45, duration: 30, isCombo: false },
    { id: "s3", name: "Combo Cabelo + Barba", price: 95, duration: 75, isCombo: true }
  ]
};

export default function BusinessPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState<"services" | "datetime">("services");
  const [business, setBusiness] = useState(mockBusiness);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
  const [slots, setSlots] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Generate next 7 days
  const nextDays = Array.from({ length: 7 }).map((_, i) => addDays(startOfToday(), i));

  useEffect(() => {
    if (step === "datetime" && selectedService) {
      loadSlots(selectedDate);
    }
  }, [step, selectedDate, selectedService]);

  const loadSlots = async (date: Date) => {
    setLoadingSlots(true);
    // Real API call would go here:
    // const res = await fetch('/api/slots', { method: 'POST', body: JSON.stringify({ date: format(date, 'yyyy-MM-dd'), businessId: business.id, duration: selectedService.duration }) });
    
    // Simulate API delay and logic
    setTimeout(() => {
      const mockSlots = [];
      let current = new Date(date);
      current.setHours(9, 0, 0, 0); // 09:00
      
      const endOfDay = new Date(date);
      endOfDay.setHours(18, 0, 0, 0); // 18:00
      
      // Generate some fake available slots avoiding the ones in the past if it's today
      const now = new Date();
      while (current < endOfDay) {
        if (current > now || date > new Date()) {
          // randomly remove some slots to simulate occupation
          if (Math.random() > 0.3) {
            mockSlots.push(current.toISOString());
          }
        }
        current = new Date(current.getTime() + 30 * 60000); // add 30 min
      }
      setSlots(mockSlots);
      setLoadingSlots(false);
    }, 600);
  };

  const handleContinue = () => {
    if (step === "services" && selectedService) {
      setStep("datetime");
    } else if (step === "datetime" && selectedSlot) {
      // Confirmed, redirect to confirm page
      navigate(`/${slug}/confirm`, { state: { service: selectedService, date: selectedSlot, business } });
    }
  };

  return (
    <div className="flex flex-col h-[100dvh]">
      {/* Header Image */}
      <div className="h-64 relative shrink-0">
        <img src={business.coverUrl} alt="Cover" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-[#1c1c1e]/60 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 text-white text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl mx-auto mb-3 backdrop-blur-md flex items-center justify-center font-bold text-2xl border apple-border">
            BC
          </div>
          <h1 className="text-xl font-bold tracking-tight">{business.name}</h1>
          <p className="text-white/50 text-[10px] mt-1">{business.description}</p>
        </div>
        <button 
          onClick={() => step === "datetime" ? setStep("services") : navigate(-1)}
          className="absolute top-6 left-4 w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center border apple-border text-white hover:bg-black/60 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-6 pt-8 pb-28 bg-[#1c1c1e]">
        <AnimatePresence mode="wait">
          {step === "services" && (
            <motion.div 
              key="services" 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h2 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-4">Selecione o Serviço</h2>
              {business.services.map(s => (
                <div 
                  key={s.id} 
                  onClick={() => setSelectedService(s)}
                  className={cn(
                    "bg-white/5 rounded-xl p-4 flex justify-between items-center cursor-pointer transition-all border",
                    selectedService?.id === s.id ? "bg-white/10 border-blue-500 ring-1 ring-blue-500" : "apple-border border-white/10"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div>
                      <h3 className="font-semibold text-sm">{s.name}</h3>
                      <p className="text-[10px] text-zinc-500 font-normal">{s.duration} min • R$ {s.price}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "w-5 h-5 flex items-center justify-center rounded-full border text-[10px]",
                    selectedService?.id === s.id ? "bg-blue-500 border-blue-500 text-white" : "border-zinc-600"
                  )}>
                    {selectedService?.id === s.id && <Check size={12} strokeWidth={3} />}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {step === "datetime" && (
            <motion.div 
              key="datetime" 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-4">Escolha a Data</h2>
                <div className="flex gap-3 overflow-x-auto pb-4 snap-x hide-scrollbar mask-edge">
                  {nextDays.map(date => {
                    const isSelected = selectedDate.toDateString() === date.toDateString();
                    return (
                      <button
                        key={date.toISOString()}
                        onClick={() => { setSelectedDate(date); setSelectedSlot(null); }}
                        className={cn(
                          "shrink-0 snap-start w-[4.5rem] h-20 rounded-2xl flex flex-col items-center justify-center gap-1 transition-colors border shadow-sm",
                          isSelected 
                            ? "bg-white text-black border-white" 
                            : "bg-zinc-800 text-white border-transparent"
                        )}
                      >
                        <span className="text-[10px] uppercase font-bold opacity-60">
                          {format(date, "EEE", { locale: ptBR })}
                        </span>
                        <span className="text-xl font-bold">{format(date, "dd")}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <h2 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-4">Horários Disponíveis (Hoje)</h2>
                {loadingSlots ? (
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                      <div key={i} className="h-10 bg-white/5 rounded-lg animate-pulse border apple-border" />
                    ))}
                  </div>
                ) : slots.length > 0 ? (
                  <div className="grid grid-cols-3 gap-2">
                    {slots.map(slot => {
                      const isSelected = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          onClick={() => setSelectedSlot(slot)}
                          className={cn(
                            "py-2.5 rounded-lg text-center text-[10px] font-bold transition-all shadow-sm",
                            isSelected 
                              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                              : "bg-zinc-800 text-white/90 border border-transparent"
                          )}
                        >
                          {format(new Date(slot), "HH:mm")}
                        </button>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-zinc-800 rounded-xl">
                    <p className="text-white/60 text-sm">Nenhum horário hoje.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fixed Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#1c1c1e] via-[#1c1c1e]/90 to-transparent">
        <div className="max-w-md mx-auto">
          <button 
            disabled={(step === "services" && !selectedService) || (step === "datetime" && !selectedSlot)}
            onClick={handleContinue}
            className="w-full bg-white text-black py-4 rounded-2xl text-xs font-bold shadow-xl disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            {step === "services" ? "Continuar" : "Confirmar Agendamento"}
          </button>
        </div>
      </div>
    </div>
  );
}
