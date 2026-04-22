import { Link } from "react-router-dom";
import { Scissors, MapPin, CalendarCheck, BarChart3, ChevronRight, Menu, X, Smartphone } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white overflow-x-hidden font-sans selection:bg-blue-500/30">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b apple-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Scissors size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Barber Click</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Sobre</a>
            <a href="#funcionalidades" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Funcionalidades</a>
            <a href="#cliente" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Área do Cliente</a>
            <a href="#barbeiro" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Área do Barbeiro</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/role" className="text-sm font-medium hover:text-zinc-300 transition-colors">Entrar</Link>
            <Link to="/role" className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-bold hover:bg-zinc-200 transition-colors shadow-xl">
              Cadastre-se
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#0a0a0c]/95 backdrop-blur-xl pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-xl font-medium">
              <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className="border-b apple-border pb-4">Sobre</a>
              <a href="#funcionalidades" onClick={() => setMobileMenuOpen(false)} className="border-b apple-border pb-4">Funcionalidades</a>
              <a href="#cliente" onClick={() => setMobileMenuOpen(false)} className="border-b apple-border pb-4">Área do Cliente</a>
              <a href="#barbeiro" onClick={() => setMobileMenuOpen(false)} className="border-b apple-border pb-4">Área do Barbeiro</a>
              <div className="flex flex-col gap-4 mt-4">
                <Link to="/role" className="ios-btn-secondary text-center" onClick={() => setMobileMenuOpen(false)}>Entrar</Link>
                <Link to="/role" className="ios-btn text-center" onClick={() => setMobileMenuOpen(false)}>Criar Conta</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 pt-32 pb-20 px-6">
        
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 py-12 md:py-24" id="sobre">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block px-4 py-1.5 rounded-full border apple-border bg-white/5 text-[10px] font-bold uppercase tracking-wider text-blue-400 mb-6">
              O futuro da sua barbearia
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
              Agendamentos <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                nunca foram tão fáceis.
              </span>
            </h1>
            <p className="text-lg text-zinc-400 mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Barber Click conecta clientes às melhores barbearias da região. Gerencie seu negócio com um painel completo de onde estiver.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/barbearia-premium" className="ios-btn sm:w-auto px-8 w-full">
                Ver Demo do Cliente
              </Link>
              <Link to="/admin" className="ios-btn-secondary sm:w-auto px-8 w-full flex items-center justify-center gap-2">
                Painel do Barbeiro <ChevronRight size={16} />
              </Link>
            </div>
            <div className="mt-10 flex items-center justify-center md:justify-start gap-6 text-sm text-zinc-500 font-medium">
               <div className="flex items-center gap-2">
                 <CheckCircleIcon /> Sem taxas ocultas
               </div>
               <div className="flex items-center gap-2">
                 <CheckCircleIcon /> Setup imediato
               </div>
            </div>
          </div>
          
          <div className="flex-1 relative w-full max-w-md mx-auto">
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 blur-3xl rounded-full"></div>
             {/* Abstract UI representation */}
             <div className="relative glass rounded-[40px] border apple-border p-4 shadow-2xl flex flex-col h-[600px]">
                <div className="w-full h-8 flex justify-center mb-4">
                  <div className="w-32 h-6 bg-black rounded-b-xl -mt-4 z-20"></div>
                </div>
                <div className="flex-1 bg-[#1c1c1e] rounded-3xl overflow-hidden relative border border-white/5 flex items-center justify-center">
                   <div className="text-center p-6 w-full">
                      <div className="w-20 h-20 bg-blue-600/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                         <CalendarCheck size={32} className="text-blue-500"/>
                      </div>
                      <div className="space-y-4 w-full max-w-[250px] mx-auto">
                        <div className="h-16 w-full bg-white/5 rounded-2xl animate-pulse"></div>
                        <div className="h-16 w-full bg-white/5 rounded-2xl animate-pulse"></div>
                        <div className="h-16 w-full bg-white/10 border border-blue-500/30 rounded-2xl flex items-center px-4">
                           <div className="w-8 h-8 rounded-full bg-white/10 mr-3"></div>
                           <div className="h-3 w-20 bg-white/20 rounded-full"></div>
                        </div>
                      </div>
                   </div>
                   <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
                </div>
             </div>
          </div>
        </section>

        {/* Client Features */}
        <section className="max-w-7xl mx-auto py-24" id="cliente">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 px-4"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Área do Cliente</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Encontre as melhores barbearias próximas a você, confira os serviços e reserve seu horário em segundos.</p>
          </motion.div>

          {/* Mobile Stacking & Desktop Grid */}
          <div className="flex flex-col md:grid md:grid-cols-3 gap-6 px-4 md:px-0">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <FeatureCard 
                icon={<MapPin size={24} className="text-blue-400" />}
                title="Geolocalização"
                desc="Descubra barbearias próximas utilizando a integração nativa com o Google Maps."
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <FeatureCard 
                icon={<Smartphone size={24} className="text-indigo-400" />}
                title="Agendamento Fácil"
                desc="Escolha a data, horário e serviço desejado com poucos toques no celular."
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <FeatureCard 
                icon={<UsersIcon size={24} className="text-teal-400" />}
                title="Perfis Detalhados"
                desc="Veja fotos do local, portfólio de cortes, tabela de preços e avaliações de outros clientes."
              />
            </motion.div>
          </div>
        </section>

        {/* Barber Features */}
        <section className="max-w-7xl mx-auto py-24 border-t apple-border" id="barbeiro">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="glass rounded-3xl p-8 border apple-border rotate-2">
                 <div className="flex justify-between items-end mb-8">
                    <div>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Rendimento Mensal</p>
                      <h3 className="text-3xl font-bold">R$ 14.850</h3>
                    </div>
                    <div className="text-green-400 text-sm font-bold bg-green-400/10 px-3 py-1 rounded-full">+24%</div>
                 </div>
                 {/* Chart bar mock */}
                 <div className="h-32 flex items-end gap-3 w-full border-b apple-border pb-4">
                    {[40, 60, 45, 80, 55, 90, 100].map((h, i) => (
                      <div key={i} className="flex-1 bg-white/10 hover:bg-blue-500 transition-colors rounded-t flex flex-col justify-end overflow-hidden group">
                        <motion.div 
                           initial={{ height: 0 }}
                           whileInView={{ height: `${h}%` }}
                           transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                           className="w-full bg-blue-500" 
                        ></motion.div>
                      </div>
                    ))}
                 </div>
                 <div className="flex justify-between mt-4">
                   <p className="text-[10px] text-zinc-500">Seg</p>
                   <p className="text-[10px] text-zinc-500">Dom</p>
                 </div>
              </div>
            </motion.div>
            
            <div className="order-1 lg:order-2">
               <motion.h2 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="text-3xl md:text-5xl font-bold tracking-tight mb-6"
               >
                 Dashboard do Barbeiro
               </motion.h2>
               <motion.p 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.1 }}
                 className="text-zinc-400 mb-8 text-lg border-l-2 border-blue-500 pl-4"
               >
                 Tenha o controle total do seu negócio na palma da mão. 
               </motion.p>

               <div className="space-y-6">
                 {[
                   {
                     icon: <BarChart3 size={20} className="text-zinc-300" />,
                     title: "BI & Analytics",
                     desc: "Acompanhe faturamento, métricas de crescimento e identifique quais serviços estão trazendo mais lucro."
                   },
                   {
                     icon: <CalendarCheck size={20} className="text-zinc-300" />,
                     title: "Gestão de Agenda Inteligente",
                     desc: "Visualização de agendamentos do dia, bloqueios rápidos e redução de no-shows (cancelamentos)."
                   },
                   {
                     icon: <Scissors size={20} className="text-zinc-300" />,
                     title: "Catálogo de Serviços e Retenção",
                     desc: "Mostre seu trabalho com fotos, edite preços facilmente. Saiba quais clientes pararam de frequentar para fazer remarketing."
                   }
                 ].map((item, index) => (
                   <motion.div 
                     key={index}
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true, margin: "-50px" }}
                     transition={{ duration: 0.5, delay: index * 0.15 }}
                     className="flex gap-4"
                   >
                     <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border apple-border">
                       {item.icon}
                     </div>
                     <div>
                       <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                       <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                     </div>
                   </motion.div>
                 ))}
               </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto py-24 text-center">
            <div className="glass p-12 rounded-[40px] border apple-border relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent"></div>
               <div className="relative z-10">
                 <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Eleve o nível da sua Barbearia.</h2>
                 <p className="text-zinc-400 mb-10 max-w-xl mx-auto leading-relaxed">
                   Abandone a agenda de papel e o caos do WhatsApp. Crie sua conta grátis em minutos, libere seu link aos clientes e deixe o Barber Click lotar sua agenda.
                 </p>
                 <div className="flex justify-center">
                   <Link to="/role" className="ios-btn w-full max-w-md shadow-2xl shadow-blue-500/20 py-4 text-base">
                     Criar Conta Grátis
                   </Link>
                 </div>
               </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t apple-border bg-black/50 py-12 px-6">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Scissors size={14} className="text-white" />
             </div>
             <span className="font-bold tracking-tight text-white">Barber Click</span>
           </div>
           <p className="text-zinc-600 text-[10px] tracking-widest uppercase text-center order-3 md:order-none w-full md:w-auto mt-4 md:mt-0">
             © 2024 Barber Click. Todos os direitos reservados.
           </p>
           <div className="flex gap-6 w-full md:w-auto justify-center md:justify-end">
             <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs font-medium">Termos</a>
             <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs font-medium">Privacidade</a>
           </div>
         </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="glass p-8 rounded-3xl border apple-border hover:bg-white/[0.08] transition-colors cursor-default">
      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border apple-border mb-6 shadow-inner text-white">
        {icon}
      </div>
      <h3 className="font-bold text-xl mb-3">{title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.75 12L10.58 14.83L16.25 9.17004" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function UsersIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8.5 11C10.7091 11 12.5 9.20914 12.5 7C12.5 4.79086 10.7091 3 8.5 3C6.29086 3 4.5 4.79086 4.5 7C4.5 9.20914 6.29086 11 8.5 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
