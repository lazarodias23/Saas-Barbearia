import { useLocation, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CheckCircle2, MapPin } from "lucide-react";
import { motion } from "motion/react";

export default function BookingConfirmPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { service, date, business } = location.state || {};

  if (!service || !date) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-white p-4">
        <p>Dados inválidos. Volte e tente novamente.</p>
      </div>
    );
  }

  const slotDate = new Date(date);
  
  // WhatsApp Link Generator
  const formatMsg = `Olá! Gostaria de confirmar meu agendamento:
*Barbearia*: ${business.name}
*Serviço*: ${service.name} (R$ ${service.price})
*Data*: ${format(slotDate, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}`;
  
  const wpUrl = `https://api.whatsapp.com/send?phone=5511999999999&text=${encodeURIComponent(formatMsg)}`;

  return (
    <div className="min-h-screen bg-[#1c1c1e] flex flex-col p-6 text-center">
      <div className="flex-1 flex flex-col justify-center items-center pb-24">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-8 mx-auto"
        >
          <CheckCircle2 size={40} />
        </motion.div>

        <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">Agendado com Sucesso!</h1>
        <p className="text-zinc-500 text-sm w-4/5 mx-auto mb-10 leading-relaxed">
          Seu horário foi reservado. Você receberá lembretes via WhatsApp.
        </p>

        <div className="w-full bg-white/5 rounded-3xl p-6 text-left border apple-border max-w-sm mx-auto shadow-xl">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/5">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center font-bold">BC</div>
            <div>
              <h3 className="font-semibold text-sm">{business.name}</h3>
              <p className="text-[10px] text-zinc-500">Agendamento Confirmado</p>
            </div>
          </div>
          
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-zinc-500 font-medium">Serviço</span>
              <span className="font-semibold">{service.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-500 font-medium">Data</span>
              <span className="font-semibold capitalize">{format(slotDate, "EEEE, dd 'de' MMMM", { locale: ptBR })}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-500 font-medium">Horário</span>
              <span className="font-semibold">{format(slotDate, "HH:mm")}</span>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-white/5">
              <span className="text-zinc-500 font-medium">Total</span>
              <span className="font-bold text-lg text-blue-500">R$ {service.price}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#1c1c1e] via-[#1c1c1e]/90 to-transparent flex flex-col gap-3">
        <a 
          href={wpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ios-btn bg-[#25D366] text-white flex items-center justify-center border-none shadow-lg shadow-[#25D366]/20"
        >
          Notificar no WhatsApp
        </a>
        <button 
          onClick={() => navigate("/")}
          className="ios-btn-secondary"
        >
          Voltar para Início
        </button>
      </div>
    </div>
  );
}
