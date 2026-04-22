import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, MapPin, Star, ChevronRight, SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";

const mockBarbershops = [
  {
    id: "barbearia-premium",
    name: "Barbearia Premium",
    distance: "0.8 km",
    rating: 4.9,
    reviews: 128,
    address: "Rua Bela Vista, 145",
    image: "https://images.unsplash.com/photo-1549887552-cb1071d3e5ca?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "vintage-hair",
    name: "Vintage Hair Club",
    distance: "1.2 km",
    rating: 4.7,
    reviews: 84,
    address: "Av. Paulista, 1000",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "barber-king",
    name: "Barber King Classic",
    distance: "2.5 km",
    rating: 4.8,
    reviews: 215,
    address: "Rua Augusta, 431",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=600&auto=format&fit=crop"
  }
];

export default function ClientExplore() {
  const location = useLocation();
  const userName = location.state?.user?.name || "Visitante";
  const userAddress = location.state?.user?.address || "São Paulo, SP";
  const [search, setSearch] = useState("");

  const filteredBarbershops = mockBarbershops.filter(b => b.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-[100dvh] bg-[#0a0a0c] text-white flex flex-col pb-10">
      <div className="sticky top-0 z-50 glass border-b apple-border px-6 pt-12 pb-6 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
         <div className="max-w-xl mx-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-zinc-400 text-sm mb-1">Olá, <span className="text-white font-medium">{userName}</span> 👋</p>
                <div className="flex items-center gap-1.5 text-blue-400">
                  <MapPin size={16} />
                  <span className="text-xs font-bold truncate max-w-[200px]">{userAddress}</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center font-bold text-lg shadow-lg">
                {userName.charAt(0).toUpperCase()}
              </div>
            </div>

            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="Buscar barbearia..." 
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full bg-[#1c1c1e] border apple-border rounded-full pl-12 pr-4 py-3.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-500 font-medium"
                />
              </div>
              <button className="w-[50px] shrink-0 bg-[#1c1c1e] border apple-border rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                <SlidersHorizontal size={18} />
              </button>
            </div>
         </div>
      </div>

      <div className="flex-1 w-full max-w-xl mx-auto px-6 pt-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <h2 className="text-xl font-bold tracking-tight mb-6">Perto de você</h2>
        
        <div className="space-y-4 relative">
          {/* Timeline Connector Line */}
          <div className="absolute left-6 top-10 bottom-10 w-px bg-white/5 hidden sm:block"></div>

          {filteredBarbershops.map((shop, i) => (
            <Link key={shop.id} to={`/${shop.id}`}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-3 rounded-3xl border apple-border flex flex-col sm:flex-row gap-4 mb-4 hover:bg-white/5 transition-all group"
              >
                <div className="h-48 sm:h-32 sm:w-32 rounded-2xl overflow-hidden shrink-0 relative">
                   <img src={shop.image} alt={shop.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent sm:hidden"></div>
                   <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold sm:hidden border apple-border flex items-center gap-1">
                     <MapPin size={10} /> {shop.distance}
                   </div>
                </div>
                
                <div className="flex-1 py-1 sm:py-2 pr-2 flex flex-col justify-center">
                   <div className="flex justify-between items-start mb-1">
                     <h3 className="font-bold text-lg leading-tight">{shop.name}</h3>
                     <div className="hidden sm:flex items-center gap-1 text-[10px] font-bold text-zinc-400 bg-white/5 px-2 py-1 rounded border apple-border shrink-0">
                        <MapPin size={10} /> {shop.distance}
                     </div>
                   </div>
                   
                   <p className="text-xs text-zinc-400 mb-3 line-clamp-1">{shop.address}</p>
                   
                   <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-1.5">
                        <Star size={14} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-bold">{shop.rating}</span>
                        <span className="text-xs text-zinc-500 tracking-wide">({shop.reviews})</span>
                      </div>
                      
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white group-hover:scale-110 shadow-lg shadow-blue-500/20 transition-transform">
                        <ChevronRight size={16} />
                      </div>
                   </div>
                </div>
              </motion.div>
            </Link>
          ))}

          {filteredBarbershops.length === 0 && (
            <div className="text-center py-20 text-zinc-500 text-sm">
              Nenhuma barbearia encontrada na sua região.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
