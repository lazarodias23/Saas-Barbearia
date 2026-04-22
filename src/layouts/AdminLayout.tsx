import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Calendar, Scissors, Users, BarChart3, Settings, Plus, Share, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import AdminAppointmentModal from "@/components/admin/AdminAppointmentModal";

export default function AdminLayout() {
  const location = useLocation();
  const path = location.pathname;
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyLink = () => {
    // Generate the mocked URL that leads to this barbershop's booking page
    const url = `${window.location.origin}/barbearia-premium`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
    }
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="flex flex-col md:flex-row h-[100dvh] w-screen overflow-hidden bg-[#0a0a0c] text-white">
      {/* Mobile Header (Hidden on Desktop) */}
      <header className="md:hidden h-16 flex items-center justify-between px-4 border-b apple-border glass shrink-0 z-20">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-lg">B</div>
           <span className="text-lg font-semibold tracking-tight">Barber Click</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleCopyLink} className="w-8 h-8 rounded-full bg-white/5 border apple-border text-white flex items-center justify-center transition-colors">
            {isCopied ? <Check size={14} className="text-green-400" /> : <Share size={14} />}
          </button>
          <button onClick={() => setIsModalOpen(true)} className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center transition-transform hover:scale-105 active:scale-95">
              <Plus size={18} />
          </button>
        </div>
      </header>

      {/* Desktop Sidebar (Hidden on Mobile) */}
      <aside className="w-64 glass border-r apple-border flex-col p-6 hidden md:flex shrink-0 z-20">
        <div className="flex items-center gap-3 mb-10 text-white">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl">B</div>
          <span className="text-xl font-semibold tracking-tight">Barber Click</span>
        </div>
        <nav className="space-y-1">
          <Link to="/admin" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors", path === "/admin" ? "bg-white/10 font-medium text-white" : "text-zinc-400 hover:text-white")}>
            <Calendar size={18} />
            <span>Agenda</span>
          </Link>
          <Link to="/admin/dashboard" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors", path === "/admin/dashboard" ? "bg-white/10 font-medium text-white" : "text-zinc-400 hover:text-white")}>
            <BarChart3 size={18} />
            <span>Painel</span>
          </Link>
          <Link to="/admin/services" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors", path === "/admin/services" ? "bg-white/10 font-medium text-white" : "text-zinc-400 hover:text-white")}>
            <Scissors size={18} />
            <span>Serviços</span>
          </Link>
          <Link to="/admin/clients" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors", path === "/admin/clients" ? "bg-white/10 font-medium text-white" : "text-zinc-400 hover:text-white")}>
            <Users size={18} />
            <span>Clientes</span>
          </Link>
          <Link to="/admin/settings" className={cn("flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors", path === "/admin/settings" ? "bg-white/10 font-medium text-white" : "text-zinc-400 hover:text-white")}>
            <Settings size={18} />
            <span>Configurações</span>
          </Link>
        </nav>
        <div className="mt-auto pt-6 border-t apple-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-zinc-700 to-zinc-500 flex items-center justify-center">
              <span className="text-xs font-bold text-white">BS</span>
            </div>
            <div>
              <p className="text-xs font-semibold">Barbearia Premium</p>
              <p className="text-[10px] text-zinc-500">Plano Pro</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        {/* Desktop Header (Hidden on Mobile) */}
        <header className="hidden md:flex h-16 items-center justify-between px-8 border-b apple-border glass shrink-0">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold tracking-tight">Barber Click</h1>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={handleCopyLink} className="text-zinc-400 hover:text-white text-sm font-medium transition-colors mr-2 flex items-center gap-1.5 focus:outline-none w-32 border apple-border px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10">
              {isCopied ? <Check size={14} className="text-green-400" /> : <Share size={14} />}
              <span className="text-xs">{isCopied ? "Link Copiado!" : "Compartilhar Link"}</span>
            </button>
            <button onClick={() => setIsModalOpen(true)} className="bg-white text-black px-4 py-1.5 rounded-full text-xs font-semibold hover:bg-zinc-200 transition-transform hover:scale-105 active:scale-95 shadow-lg">Novo Agendamento</button>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-4 sm:p-8 flex-1 overflow-y-auto overflow-x-hidden pb-24 md:pb-8 relative">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Navigation (Hidden on Desktop) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass border-t apple-border pb-safe pt-2 px-6 flex justify-between z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] bg-[#1c1c1e] backdrop-blur-xl">
         <Link to="/admin" className={cn("flex flex-col items-center gap-1 p-2", path === "/admin" ? "text-blue-500" : "text-zinc-500 hover:text-white")}>
           <Calendar size={22} />
           <span className="text-[10px] font-medium">Agenda</span>
         </Link>
         <Link to="/admin/dashboard" className={cn("flex flex-col items-center gap-1 p-2", path === "/admin/dashboard" ? "text-blue-500" : "text-zinc-500 hover:text-white")}>
           <BarChart3 size={22} />
           <span className="text-[10px] font-medium">Painel</span>
         </Link>
         <Link to="/admin/services" className={cn("flex flex-col items-center gap-1 p-2", path === "/admin/services" ? "text-blue-500" : "text-zinc-500 hover:text-white")}>
           <Scissors size={22} />
           <span className="text-[10px] font-medium">Serviços</span>
         </Link>
         <Link to="/admin/clients" className={cn("flex flex-col items-center gap-1 p-2", path === "/admin/clients" ? "text-blue-500" : "text-zinc-500 hover:text-white")}>
           <Users size={22} />
           <span className="text-[10px] font-medium">Clientes</span>
         </Link>
         <Link to="/admin/settings" className={cn("flex flex-col items-center gap-1 p-2", path === "/admin/settings" ? "text-blue-500" : "text-zinc-500 hover:text-white")}>
           <Settings size={22} />
           <span className="text-[10px] font-medium">Ajustes</span>
         </Link>
      </nav>

      {/* Appointment Modal Overlay */}
      <AdminAppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
