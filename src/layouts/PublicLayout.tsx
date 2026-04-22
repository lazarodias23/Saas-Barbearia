import { Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-black text-white flex justify-center py-0 md:py-8 overflow-y-auto">
      <main className="max-w-[400px] w-[100vw] min-h-[100dvh] md:min-h-[800px] md:h-[800px] md:rounded-[40px] relative overflow-hidden bg-[#1c1c1e] shadow-2xl shadow-blue-500/5 md:border-[8px] md:border-[#333]">
        <div className="hidden md:block w-[120px] h-[25px] bg-[#333] absolute top-0 left-1/2 -translate-x-1/2 rounded-b-[15px] z-50"></div>
        <Outlet />
      </main>
    </div>
  );
}
