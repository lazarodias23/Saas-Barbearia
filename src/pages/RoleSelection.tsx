import { Link } from "react-router-dom";
import { Scissors, User, ChevronRight, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

export default function RoleSelection() {
  return (
    <div className="min-h-[100dvh] bg-[#0a0a0c] text-white flex flex-col pt-12 px-6">
      <Link to="/" className="w-10 h-10 rounded-full bg-white/5 border apple-border flex items-center justify-center text-zinc-400 hover:text-white transition-colors mb-12 shrink-0">
        <ArrowLeft size={20} />
      </Link>
      
      <div className="flex-1 w-full max-w-md mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="flex justify-center mb-8">
           <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/20">
              <Scissors size={28} className="text-white" />
           </div>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-center mb-2">Bem-vindo(a)!</h1>
        <p className="text-zinc-400 text-center mb-10">Como você deseja acessar a plataforma?</p>

        <div className="space-y-4">
          <Link to="/client/register">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass p-6 rounded-[28px] border apple-border flex items-center justify-between group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 transition-colors"></div>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center border border-blue-500/20">
                  <User size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Sou Cliente</h3>
                  <p className="text-xs text-zinc-400 font-medium tracking-wide">Quero agendar meu corte.</p>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-500 group-hover:bg-white/10 group-hover:text-white transition-all relative z-10">
                <ChevronRight size={20} />
              </div>
            </motion.div>
          </Link>

          <Link to="/register">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass p-6 rounded-[28px] border apple-border flex items-center justify-between group overflow-hidden relative"
            >
               <div className="absolute inset-0 bg-indigo-500/0 group-hover:bg-indigo-500/5 transition-colors"></div>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 bg-indigo-500/10 text-indigo-400 rounded-2xl flex items-center justify-center border border-indigo-500/20">
                  <Scissors size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Sou Barbeiro</h3>
                  <p className="text-xs text-zinc-400 font-medium tracking-wide">Quero gerenciar meu negócio.</p>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-500 group-hover:bg-white/10 group-hover:text-white transition-all relative z-10">
                <ChevronRight size={20} />
              </div>
            </motion.div>
          </Link>
        </div>
      </div>
    </div>
  );
}
